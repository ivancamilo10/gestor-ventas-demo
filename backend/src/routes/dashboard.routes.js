const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/resumen', async (req, res) => {
  try {
    const productos = await pool.query('SELECT COUNT(*) FROM productos');
    const clientes = await pool.query('SELECT COUNT(*) FROM clientes');
    const ventas = await pool.query('SELECT COUNT(*) AS total_ventas, COALESCE(SUM(total),0) AS monto_total FROM ventas');
    const stockBajo = await pool.query('SELECT COUNT(*) FROM productos WHERE stock <= 5');

    res.json({
      productos: Number(productos.rows[0].count),
      clientes: Number(clientes.rows[0].count),
      ventas: Number(ventas.rows[0].total_ventas),
      monto_total: Number(ventas.rows[0].monto_total),
      stock_bajo: Number(stockBajo.rows[0].count)
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener resumen' });
  }
});

module.exports = router;