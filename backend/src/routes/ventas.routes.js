const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        v.id,
        v.cliente_id,
        c.nombre AS cliente_nombre,
        v.total,
        v.metodo_pago,
        v.created_at
      FROM ventas v
      LEFT JOIN clientes c ON c.id = v.cliente_id
      ORDER BY v.id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar ventas' });
  }
});

router.post('/', async (req, res) => {
  const client = await pool.connect();

  try {
    const { cliente_id, metodo_pago, items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'La venta debe incluir items' });
    }

    await client.query('BEGIN');

    let total = 0;
    const detalles = [];

    for (const item of items) {
      if (!item.producto_id || !item.cantidad || Number(item.cantidad) <= 0) {
        throw new Error('Cada item debe incluir producto_id y una cantidad válida');
      }

      const productoResult = await client.query(
        'SELECT * FROM productos WHERE id = $1',
        [item.producto_id]
      );

      if (productoResult.rows.length === 0) {
        throw new Error(`Producto ${item.producto_id} no existe`);
      }

      const producto = productoResult.rows[0];

      if (Number(producto.stock) < Number(item.cantidad)) {
        throw new Error(`Stock insuficiente para ${producto.nombre}`);
      }

      const precioUnitario = Number(producto.precio);
      const subtotal = precioUnitario * Number(item.cantidad);
      total += subtotal;

      detalles.push({
        producto_id: item.producto_id,
        cantidad: Number(item.cantidad),
        precio_unitario: precioUnitario,
        subtotal
      });
    }

    const ventaResult = await client.query(
      'INSERT INTO ventas (cliente_id, total, metodo_pago) VALUES ($1, $2, $3) RETURNING *',
      [cliente_id || null, total, metodo_pago || null]
    );

    const venta = ventaResult.rows[0];

    for (const detalle of detalles) {
      await client.query(
        `INSERT INTO venta_detalles (venta_id, producto_id, cantidad, precio_unitario, subtotal)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          venta.id,
          detalle.producto_id,
          detalle.cantidad,
          detalle.precio_unitario,
          detalle.subtotal
        ]
      );

      await client.query(
        'UPDATE productos SET stock = stock - $1 WHERE id = $2',
        [detalle.cantidad, detalle.producto_id]
      );
    }

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Venta registrada',
      venta_id: venta.id,
      total
    });
  } catch (error) {
    await client.query('ROLLBACK');

    if (
      error.message.includes('no existe') ||
      error.message.includes('Stock insuficiente') ||
      error.message.includes('cantidad válida')
    ) {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: error.message || 'Error al registrar venta' });
  } finally {
    client.release();
  }
});

module.exports = router;