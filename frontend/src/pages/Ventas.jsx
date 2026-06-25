import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    cargarVentas();
  }, []);

  const cargarVentas = async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      const { data } = await api.get('/ventas');
      setVentas(data);
    } catch (error) {
      console.error(error);
      setErrorMsg('No se pudieron cargar las ventas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="page-title">Historial de ventas</h2>

      {loading && (
        <section className="section-card solid-panel">
          <p style={{ margin: 0, color: 'var(--muted)' }}>Cargando ventas...</p>
        </section>
      )}

      {errorMsg && (
        <section className="section-card solid-panel">
          <div className="error-box">{errorMsg}</div>
        </section>
      )}

      {!loading && !errorMsg && (
        <section className="section-card solid-panel">
          {ventas.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--muted)' }}>
              Aún no hay ventas registradas.
            </p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Método</th>
                  <th>Total</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {ventas.map((venta) => (
                  <tr key={venta.id}>
                    <td>{venta.id}</td>
                    <td>{venta.cliente_nombre || 'Cliente general'}</td>
                    <td>{venta.metodo_pago || 'N/A'}</td>
                    <td>${Number(venta.total).toLocaleString()}</td>
                    <td>
                      {venta.created_at
                        ? new Date(venta.created_at).toLocaleString()
                        : 'Sin fecha'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  );
}