import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

export default function NuevaVenta() {
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [clienteId, setClienteId] = useState('');
  const [metodoPago, setMetodoPago] = useState('efectivo');
  const [items, setItems] = useState([{ producto_id: '', cantidad: 1 }]);
  const [guardando, setGuardando] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [clientesRes, productosRes] = await Promise.all([
        api.get('/clientes'),
        api.get('/productos')
      ]);
      setClientes(clientesRes.data);
      setProductos(productosRes.data);
    } catch (error) {
      console.error(error);
      setErrorMsg('No se pudieron cargar clientes y productos.');
    }
  };

  const agregarItem = () => {
    setItems([...items, { producto_id: '', cantidad: 1 }]);
  };

  const actualizarItem = (index, campo, valor) => {
    const nuevos = [...items];
    nuevos[index][campo] = valor;
    setItems(nuevos);
  };

  const eliminarItem = (index) => {
    const nuevos = items.filter((_, i) => i !== index);
    setItems(nuevos.length ? nuevos : [{ producto_id: '', cantidad: 1 }]);
  };

  const calcularSubtotal = (item) => {
    const producto = productos.find((p) => p.id === Number(item.producto_id));
    if (!producto) return 0;
    return Number(producto.precio) * Number(item.cantidad || 0);
  };

  const total = useMemo(() => {
    return items.reduce((acc, item) => acc + calcularSubtotal(item), 0);
  }, [items, productos]);

  const guardarVenta = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const payload = {
        cliente_id: clienteId ? Number(clienteId) : null,
        metodo_pago: metodoPago,
        items: items
          .filter((item) => item.producto_id && Number(item.cantidad) > 0)
          .map((item) => ({
            producto_id: Number(item.producto_id),
            cantidad: Number(item.cantidad)
          }))
      };

      if (!payload.items.length) {
        setErrorMsg('Debes agregar al menos un producto válido.');
        setGuardando(false);
        return;
      }

      const { data } = await api.post('/ventas', payload);
      setSuccessMsg(`Venta registrada correctamente. ID: ${data.venta_id}`);
      setClienteId('');
      setMetodoPago('efectivo');
      setItems([{ producto_id: '', cantidad: 1 }]);
      await cargarDatos();
    } catch (error) {
      console.error(error);
      setErrorMsg(error.response?.data?.error || 'Error al registrar venta');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <h2 className="page-title">Nueva venta</h2>

      <section className="section-card glass-panel">
        <p style={{ marginTop: 0, color: 'var(--muted)' }}>
          Registra ventas rápidas, calcula totales automáticamente y descuenta stock en tiempo real.
        </p>

        {errorMsg && <div className="error-box">{errorMsg}</div>}
        {successMsg && (
          <div
            style={{
              background: 'rgba(34, 197, 94, 0.12)',
              color: '#d7ffe6',
              border: '1px solid rgba(34, 197, 94, 0.28)',
              padding: '12px 14px',
              borderRadius: '14px',
              marginTop: '12px'
            }}
          >
            {successMsg}
          </div>
        )}

        <form onSubmit={guardarVenta} style={{ marginTop: '20px' }}>
          <div className="form-grid">
            <select
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              className="select"
            >
              <option value="">Cliente general</option>
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>

            <select
              value={metodoPago}
              onChange={(e) => setMetodoPago(e.target.value)}
              className="select"
            >
              <option value="efectivo">Efectivo</option>
              <option value="transferencia">Transferencia</option>
              <option value="tarjeta">Tarjeta</option>
            </select>
          </div>

          <section className="section-card solid-panel" style={{ padding: '18px', marginTop: 0 }}>
            {items.map((item, index) => {
              const subtotal = calcularSubtotal(item);

              return (
                <div key={index} className="sale-row">
                  <select
                    value={item.producto_id}
                    onChange={(e) => actualizarItem(index, 'producto_id', e.target.value)}
                    className="select"
                  >
                    <option value="">Seleccione producto</option>
                    {productos.map((p) => (
                      <option key={p.id} value={p.id} disabled={Number(p.stock) <= 0}>
                        {p.nombre} - ${Number(p.precio).toLocaleString()} - Stock {p.stock}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    min="1"
                    value={item.cantidad}
                    onChange={(e) => actualizarItem(index, 'cantidad', e.target.value)}
                    className="input"
                  />

                  <button
                    type="button"
                    onClick={() => eliminarItem(index)}
                    className="btn btn-danger"
                  >
                    Quitar
                  </button>

                  <div style={{ gridColumn: '1 / -1', color: 'var(--muted)', fontSize: '14px' }}>
                    Subtotal: <strong style={{ color: 'var(--text)' }}>${subtotal.toLocaleString()}</strong>
                  </div>
                </div>
              );
            })}

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '12px' }}>
              <button type="button" onClick={agregarItem} className="btn btn-secondary">
                Agregar producto
              </button>

              <button type="submit" className="btn btn-primary" disabled={guardando}>
                {guardando ? 'Registrando...' : 'Registrar venta'}
              </button>
            </div>
          </section>

          <h3 style={{ marginTop: '20px', marginBottom: 0 }}>
            Total: ${total.toLocaleString()}
          </h3>
        </form>
      </section>
    </div>
  );
}

const row = {
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 120px',
  gap: '12px',
  marginBottom: '12px'
};

const input = {
  padding: '12px',
  border: '1px solid #d1d5db',
  borderRadius: '8px'
};

const button = {
  background: '#0f766e',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  padding: '12px 16px'
};

const secondaryBtn = {
  background: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  padding: '12px 16px'
};

const dangerBtn = {
  background: '#dc2626',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  padding: '12px 16px'
};