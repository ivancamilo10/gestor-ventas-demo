const pool = require('../db');

const crearVenta = async (req, res) => {
  const client = await pool.connect();

  try {
    const {
      cliente_id,
      metodo_pago = 'efectivo',
      descuento = 0,
      impuesto = 0,
      observacion = '',
      detalles = []
    } = req.body;

    if (!detalles || !Array.isArray(detalles) || detalles.length === 0) {
      return res.status(400).json({ error: 'La venta debe tener al menos un producto.' });
    }

    await client.query('BEGIN');

    let subtotalGeneral = 0;

    for (const item of detalles) {
      if (!item.producto_id || !item.cantidad || !item.precio_unitario) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: 'Cada detalle debe incluir producto_id, cantidad y precio_unitario.' });
      }

      const subtotalItem = Number(item.cantidad) * Number(item.precio_unitario);
      subtotalGeneral += subtotalItem;
    }

    const total = subtotalGeneral - Number(descuento) + Number(impuesto);

    const ventaResult = await client.query(
      `
      INSERT INTO ventas (cliente_id, subtotal, descuento, impuesto, total, metodo_pago, observacion)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
      `,
      [
        cliente_id || null,
        subtotalGeneral,
        descuento,
        impuesto,
        total,
        metodo_pago,
        observacion
      ]
    );

    const venta = ventaResult.rows[0];

    for (const item of detalles) {
      const subtotalItem = Number(item.cantidad) * Number(item.precio_unitario);

      await client.query(
        `
        INSERT INTO venta_detalles (venta_id, producto_id, cantidad, precio_unitario, subtotal)
        VALUES ($1, $2, $3, $4, $5)
        `,
        [
          venta.id,
          item.producto_id,
          item.cantidad,
          item.precio_unitario,
          subtotalItem
        ]
      );
    }

    await client.query('COMMIT');

    res.status(201).json({
      mensaje: 'Venta creada correctamente',
      venta_id: venta.id,
      venta
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error creando venta:', error);
    res.status(500).json({ error: 'Error interno al crear la venta.' });
  } finally {
    client.release();
  }
};

const listarVentas = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT v.*, c.nombre AS cliente_nombre
      FROM ventas v
      LEFT JOIN clientes c ON c.id = v.cliente_id
      ORDER BY v.id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error('Error listando ventas:', error);
    res.status(500).json({ error: 'Error interno al listar ventas.' });
  }
};

module.exports = {
  crearVenta,
  listarVentas
};