import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [resumen, setResumen] = useState({
    productos: 0,
    clientes: 0,
    ventas: 0,
    monto_total: 0,
    stock_bajo: 0
  });

  useEffect(() => {
    cargarResumen();
  }, []);

  const cargarResumen = async () => {
    try {
      const { data } = await api.get('/dashboard/resumen');
      setResumen(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>

      <div className="kpi-grid">
        <div className="kpi-card glass-panel">
          <h3>Productos</h3>
          <p>{resumen.productos}</p>
        </div>

        <div className="kpi-card glass-panel">
          <h3>Clientes</h3>
          <p>{resumen.clientes}</p>
        </div>

        <div className="kpi-card glass-panel">
          <h3>Ventas</h3>
          <p>{resumen.ventas}</p>
        </div>

        <div className="kpi-card glass-panel">
          <h3>Total vendido</h3>
          <p>${Number(resumen.monto_total).toLocaleString()}</p>
        </div>

        <div className="kpi-card glass-panel">
          <h3>Stock bajo</h3>
          <p>{resumen.stock_bajo}</p>
        </div>
      </div>

      <section className="section-card solid-panel">
        <h3 style={{ marginTop: 0 }}>Vista general</h3>
        <p style={{ color: 'var(--muted)' }}>
          El sistema automatiza ventas, descuenta inventario y centraliza métricas clave del negocio.
        </p>
      </section>
    </div>
  );
}