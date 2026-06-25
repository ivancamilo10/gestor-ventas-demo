import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    email: ''
  });

  const pageStyle = {
    color: '#f8fbff'
  };

  const titleStyle = {
    margin: '0 0 18px',
    fontSize: '28px',
    fontWeight: 800,
    color: '#f8fbff'
  };

  const glassPanel = {
    marginTop: '22px',
    borderRadius: '22px',
    padding: '22px',
    background: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.32)',
    backdropFilter: 'blur(16px) saturate(150%)',
    WebkitBackdropFilter: 'blur(16px) saturate(150%)'
  };

  const solidPanel = {
    marginTop: '22px',
    borderRadius: '22px',
    padding: '22px',
    background: 'rgba(8, 15, 27, 0.94)',
    border: '1px solid rgba(255,255,255,0.08)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.32)',
    color: '#f8fbff'
  };

  const formGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px',
    marginBottom: '0'
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.12)',
    background: 'rgba(255,255,255,0.06)',
    color: '#f8fbff',
    outline: 'none',
    fontSize: '15px'
  };

  const buttonStyle = {
    border: 'none',
    borderRadius: '16px',
    padding: '14px 18px',
    fontWeight: 700,
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #22c7b8, #1fb6ff)',
    color: '#fff',
    boxShadow: '0 14px 28px rgba(34, 199, 184, 0.22)'
  };

  const stackStyle = {
    display: 'grid',
    gap: '14px'
  };

  const clientCard = {
    padding: '18px',
    borderRadius: '18px',
    background: 'rgba(8, 15, 27, 0.88)',
    border: '1px solid rgba(255,255,255,0.08)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.22)',
    color: '#f8fbff'
  };

  const clientName = {
    margin: '0 0 8px',
    color: '#ffffff',
    fontSize: '18px',
    fontWeight: 700
  };

  const clientText = {
    margin: '0 0 6px',
    color: '#b7c4d6',
    fontSize: '15px'
  };

  const emptyText = {
    color: '#b7c4d6',
    margin: 0
  };

  const errorStyle = {
    color: '#ffb4c0',
    margin: 0
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const response = await api.get('/clientes');
      setClientes(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Error cargando clientes:', error);
      setErrorMsg('No se pudieron cargar los clientes.');
      setClientes([]);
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
      await api.post('/clientes', form);
      setForm({
        nombre: '',
        telefono: '',
        email: ''
      });
      cargarClientes();
    } catch (error) {
      console.error('Error creando cliente:', error);
      setErrorMsg('No se pudo guardar el cliente.');
    }
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>Clientes</h2>

      <section style={glassPanel}>
        <form onSubmit={handleSubmit} style={formGrid}>
          <input
            style={inputStyle}
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            required
          />
          <input
            style={inputStyle}
            name="telefono"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={handleChange}
            required
          />
          <input
            style={inputStyle}
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <button style={buttonStyle} type="submit">
            Guardar
          </button>
        </form>
      </section>

      <section style={solidPanel}>
        {loading && <p style={emptyText}>Cargando clientes...</p>}
        {errorMsg && <p style={errorStyle}>{errorMsg}</p>}

        {!loading && !errorMsg && clientes.length === 0 && (
          <p style={emptyText}>No hay clientes registrados todavía.</p>
        )}

        {!loading && !errorMsg && clientes.length > 0 && (
          <div style={stackStyle}>
            {clientes.map((cliente) => (
              <article key={cliente.id} style={clientCard}>
                <h4 style={clientName}>{cliente.nombre}</h4>
                <p style={clientText}>{cliente.telefono}</p>
                <p style={clientText}>{cliente.email}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}