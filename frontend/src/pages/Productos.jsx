import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [form, setForm] = useState({
    nombre: '',
    precio: '',
    stock: ''
  });

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const response = await api.get('/productos');
      setProductos(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Error cargando productos:', error);
      setErrorMsg('No se pudieron cargar los productos.');
      setProductos([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/productos', {
        nombre: form.nombre,
        precio: Number(form.precio),
        stock: Number(form.stock)
      });

      setForm({
        nombre: '',
        precio: '',
        stock: ''
      });

      cargarProductos();
    } catch (error) {
      console.error('Error creando producto:', error);
      setErrorMsg('No se pudo guardar el producto.');
    }
  };

  const eliminarProducto = async (id) => {
    try {
      await api.delete(`/productos/${id}`);
      cargarProductos();
    } catch (error) {
      console.error('Error eliminando producto:', error);
      setErrorMsg('No se pudo eliminar el producto.');
    }
  };

  return (
    <div>
      <h2 className="page-title">Productos</h2>

      <section className="section-card glass-panel">
        <form onSubmit={handleSubmit} className="form-grid">
          <input
            className="input"
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            required
          />

          <input
            className="input"
            name="precio"
            type="number"
            placeholder="Precio"
            value={form.precio}
            onChange={handleChange}
            required
          />

          <input
            className="input"
            name="stock"
            type="number"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary" type="submit">
            Guardar
          </button>
        </form>
      </section>

      <section className="section-card solid-panel">
        {loading && <p>Cargando productos...</p>}
        {errorMsg && <p style={{ color: '#ffb4c0' }}>{errorMsg}</p>}

        {!loading && !errorMsg && productos.length === 0 && (
          <p>No hay productos registrados todavía.</p>
        )}

        {!loading && !errorMsg && productos.length > 0 && (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre ?? '-'}</td>
                  <td>${Number(p.precio ?? 0).toLocaleString()}</td>
                  <td>{p.stock ?? 0}</td>
                  <td>
                    <button
                      className="btn btn-danger"
                      type="button"
                      onClick={() => eliminarProducto(p.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}