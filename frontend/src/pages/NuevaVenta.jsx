import { useEffect, useState } from 'react';
import api from '../services/api';

export default function NuevaVenta() {
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [clienteId, setClienteId] = useState('');
  const [metodoPago, setMetodoPago] = useState('efectivo');
  const [items, setItems] = useState([
    { producto_id: '', cantidad: 1 }
  ]);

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

  const calcularTotal = () => {
    return items.reduce((acc, item) => {
      const producto = productos.find(p => p.id === Number(item.producto_id));
      if (!producto) return acc;
      return acc + Number(producto.precio) * Number(item.cantidad);
    }, 0);
  };

  const guardarVenta = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        cliente_id: clienteId ? Number(clienteId) : null,
        metodo_pago: metodoPago,
        items: items
          .filter(item => item.producto_id && item.cantidad > 0)
          .map(item => ({
            producto_id: Number(item.producto_id),
            cantidad: Number(item.cantidad)
          }))
      };

      const { data } = await api.post('/ventas', payload);
      alert(`Venta registrada. ID: ${data.venta_id}`);

      setClienteId('');
      setMetodoPago('efectivo');
      setItems([{ producto_id: '', cantidad: 1 }]);
      cargarDatos();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || 'Error al registrar venta');
    }
  };

  return (
    <div>
      <h2>Nueva venta</h2>

      <form onSubmit={guardarVenta} style={{ marginTop: '20px' }}>
        <div style={row}>
          <select value={clienteId} onChange={(e) => setClienteId(e.target.value)} style={input}>
            <option value="">Cliente general</option>
            {clientes.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>

          <select value={metodoPago} onChange={(e) => setMetodoPago(e.target.value)} style={input}>
            <option value="efectivo">Efectivo</option>
            <option value="transferencia">Transferencia</option>
            <option value="tarjeta">Tarjeta</option>
          </select>
        </div>

        {items.map((item, index) => (
          <div key={index} style={row}>
            <select
              value={item.producto_id}
              onChange={(e) => actualizarItem(index, 'producto_id', e.target.value)}
              style={input}
            >
              <option value="">Seleccione producto</option>
              {productos.map(p => (
                <option key={p.id} value={p.id}>
                  {p.nombre} - ${Number(p.precio).toLocaleString()} - Stock {p.stock}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              value={item.cantidad}
              onChange={(e) => actualizarItem(index, 'cantidad', e.target.value)}
              style={input}
            />

            <button type="button" onClick={() => eliminarItem(index)} style={dangerBtn}>
              Quitar
            </button>
          </div>
        ))}

        <button type="button" onClick={agregarItem} style={secondaryBtn}>
          Agregar producto
        </button>

        <h3 style={{ marginTop: '20px' }}>
          Total: ${calcularTotal().toLocaleString()}
        </h3>

        <button type="submit" style={{ ...button, marginTop: '16px' }}>
          Registrar venta
        </button>
      </form>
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