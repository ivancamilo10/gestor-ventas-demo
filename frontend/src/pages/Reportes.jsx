import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Reportes() {
  const [resumen, setResumen] = useState({
    total_ventas: 0,
    monto_total: 0,
    productos_registrados: 0,
    clientes_registrados: 0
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
      const { data } = await api.get('/reportes/resumen');
      setResumen({
        total_ventas: data?.total_ventas ?? 0,
        monto_total: data?.monto_total ?? 0,
        productos_registrados: data?.productos_registrados ?? 0,
        clientes_registrados: data?.clientes_registrados ?? 0
      });
    } catch (error) {
      console.error('Error cargando reportes:', error);
      setErrorMsg('No se pudieron cargar los reportes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>Reportes</h2>

      <section style={panelStyle}>
        {loading && <p style={mutedStyle}>Cargando reportes...</p>}
        {errorMsg && <p style={errorStyle}>{errorMsg}</p>}

        {!loading && !errorMsg && (
          <>
            <p style={lineStyle}>
              <span style={strongStyle}>Total de ventas:</span> {resumen.total_ventas}
            </p>

            <p style={lineStyle}>
              <span style={strongStyle}>Monto total:</span> ${Number(resumen.monto_total).toLocaleString()}
            </p>

            <p style={lineStyle}>
              <span style={strongStyle}>Productos registrados:</span> {resumen.productos_registrados}
            </p>

            <p style={{ ...lineStyle, marginBottom: 0 }}>
              <span style={strongStyle}>Clientes registrados:</span> {resumen.clientes_registrados}
            </p>
          </>
        )}
      </section>
    </div>
  );
}