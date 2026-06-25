import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Reportes() {
  const [resumen, setResumen] = useState({
    productos: 0,
    clientes: 0,
    ventas: 0,
    monto_total: 0,
    stock_bajo: 0
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);


  const pageStyle = {
    color: '#f8fbff'
  };

  const titleStyle = {
    margin: '0 0 18px',
    fontSize: '28px',
    fontWeight: 800,
    color: '#f8fbff'
  };

  const panelStyle = {
    marginTop: '22px',
    borderRadius: '22px',
    padding: '24px',
    background: 'rgba(8, 15, 27, 0.94)',
    border: '1px solid rgba(255,255,255,0.08)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.32)',
    color: '#f8fbff'
  };

  const lineStyle = {
    margin: '0 0 16px',
    color: '#b7c4d6',
    fontSize: '16px'
  };

  const strongStyle = {
    color: '#ffffff',
    fontWeight: 800
  };

  const errorStyle = {
    color: '#ffb4c0',
    margin: 0
  };

  const mutedStyle = {
    color: '#b7c4d6',
    margin: 0
  };

   useEffect(() => {
    cargarResumen();
  }, []);

  const cargarResumen = async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      const { data } = await api.get('/dashboard/resumen');

      setResumen({
        productos: data?.productos ?? 0,
        clientes: data?.clientes ?? 0,
        ventas: data?.ventas ?? 0,
        monto_total: data?.monto_total ?? 0,
        stock_bajo: data?.stock_bajo ?? 0
      });
    } catch (error) {
      console.error('Error cargando reportes:', error);
      setErrorMsg('No se pudieron cargar los reportes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="page-title">Reportes</h2>

      {loading && (
        <section className="section-card solid-panel">
          <p style={{ margin: 0, color: 'var(--muted)' }}>Cargando reportes...</p>
        </section>
      )}

      {errorMsg && (
        <section className="section-card solid-panel">
          <div className="error-box">{errorMsg}</div>
        </section>
      )}

      {!loading && !errorMsg && (
        <>
          <div className="kpi-grid">
            <div className="kpi-card glass-panel">
              <h3>Ventas registradas</h3>
              <p>{resumen.ventas}</p>
            </div>

            <div className="kpi-card glass-panel">
              <h3>Monto total</h3>
              <p>${Number(resumen.monto_total).toLocaleString()}</p>
            </div>

            <div className="kpi-card glass-panel">
              <h3>Productos</h3>
              <p>{resumen.productos}</p>
            </div>

            <div className="kpi-card glass-panel">
              <h3>Clientes</h3>
              <p>{resumen.clientes}</p>
            </div>

            <div className="kpi-card glass-panel">
              <h3>Stock bajo</h3>
              <p>{resumen.stock_bajo}</p>
            </div>
          </div>

          <section className="section-card solid-panel">
            <p style={{ margin: 0, color: 'var(--muted)' }}>
              Este resumen concentra el estado comercial actual del sistema:
              cantidad de ventas registradas, monto acumulado, clientes,
              productos y alertas de inventario bajo.
            </p>
          </section>
        </>
      )}
    </div>
  );
}