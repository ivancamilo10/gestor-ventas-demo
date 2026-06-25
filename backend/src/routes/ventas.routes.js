const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/', async (req, res) => {
  const client = await pool.connect();

  try {
    const { cliente_id, metodo_pago, items } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ error: 'La venta debe incluir items' });
    }

    await client.query('BEGIN');

    let total = 0;
    const detalles = [];

    for (const item of items) {
      const productoResult = await client.query(
        'SELECT * FROM productos WHERE id = $1',
        [item.producto_id]
      );

      if (productoResult.rows.length === 0) {
        throw new Error(`Producto ${item.producto_id} no existe`);
      }

      const producto = productoResult.rows[0];

      if (producto.stock < item.cantidad) {
        throw new Error(`Stock insuficiente para ${producto.nombre}`);
      }

      const precioUnitario = Number(producto.precio);
      const subtotal = precioUnitario * Number(item.cantidad);
      total += subtotal;

      detalles.push({
        producto_id: item.producto_id,
        cantidad: item.cantidad,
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
        [venta.id, detalle.producto_id, detalle.cantidad, detalle.precio_unitario, detalle.subtotal]
      );

      await client.query(
        'UPDATE productos SET stock = stock - $1 WHERE id = $2',
        [detalle.cantidad, detalle.producto_id]
      );
    }

    await client.query('COMMIT');
    res.status(201).json({ message: 'Venta registrada', venta_id: venta.id, total });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message || 'Error al registrar venta' });
  } finally {
    client.release();
  }
});

module.exports = router;