import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const demoUser = {
    email: 'admin@demo.com',
    password: 'Admin123*'
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const completarDemo = () => {
    setForm(demoUser);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.email === demoUser.email &&
      form.password === demoUser.password
    ) {
      setError('');
      navigate('/dashboard');
    } else {
      setError('Credenciales incorrectas. Usa el acceso de demostración.');
    }
  };

  return (
    <div style={page}>
      <div style={leftPanel}>
        <div style={brandWrap}>
          <div style={logo}>GV</div>
          <div>
            <h1 style={brandTitle}>Gestor de Ventas</h1>
            <p style={brandText}>
              Demo administrativa para ventas, inventario, clientes y reportes.
            </p>
          </div>
        </div>

        <div style={featureBox}>
          <h2 style={featureTitle}>Acceso de demostración</h2>
          <p style={featureText}><strong>Correo:</strong> admin@demo.com</p>
          <p style={featureText}><strong>Contraseña:</strong> Admin123*</p>

          <button onClick={completarDemo} style={secondaryBtn}>
            Rellenar automáticamente
          </button>
        </div>

        <div style={miniStats}>
          <div style={statCard}>
            <span style={statNumber}>+ rápido</span>
            <span style={statLabel}>Registro de ventas</span>
          </div>
          <div style={statCard}>
            <span style={statNumber}>+ control</span>
            <span style={statLabel}>Inventario y clientes</span>
          </div>
        </div>
      </div>

      <div style={rightPanel}>
        <form onSubmit={handleSubmit} style={card}>
          <div style={badge}>Panel administrativo</div>
          <h2 style={title}>Bienvenido de nuevo</h2>
          <p style={subtitle}>
            Ingresa para administrar productos, ventas, clientes y reportes.
          </p>

          <label style={label}>Correo electrónico</label>
          <input
            type="email"
            name="email"
            placeholder="admin@demo.com"
            value={form.email}
            onChange={handleChange}
            style={input}
          />

          <label style={label}>Contraseña</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            style={input}
          />

          {error && <div style={errorBox}>{error}</div>}

          <button type="submit" style={primaryBtn}>
            Ingresar al sistema
          </button>

          <div style={hintBox}>
            <p style={hintText}>
              Usa las credenciales de demostración para entrar al dashboard.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

const page = {
  minHeight: '100vh',
  display: 'grid',
  gridTemplateColumns: '1.1fr 0.9fr',
  background: 'linear-gradient(135deg, #ecfeff 0%, #f8fafc 50%, #eef2ff 100%)'
};

const leftPanel = {
  padding: '48px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between'
};

const brandWrap = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px'
};

const logo = {
  width: '64px',
  height: '64px',
  borderRadius: '18px',
  background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
  color: '#fff',
  display: 'grid',
  placeItems: 'center',
  fontWeight: 800,
  fontSize: '22px',
  boxShadow: '0 20px 40px rgba(15, 118, 110, 0.18)'
};

const brandTitle = {
  margin: 0,
  fontSize: '34px',
  color: '#0f172a'
};

const brandText = {
  marginTop: '8px',
  color: '#475569',
  maxWidth: '520px',
  lineHeight: 1.6
};

const featureBox = {
  marginTop: '40px',
  background: 'rgba(255,255,255,0.72)',
  border: '1px solid rgba(255,255,255,0.9)',
  backdropFilter: 'blur(10px)',
  padding: '28px',
  borderRadius: '24px',
  maxWidth: '520px',
  boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)'
};

const featureTitle = {
  marginTop: 0,
  marginBottom: '12px',
  color: '#0f172a'
};

const featureText = {
  margin: '8px 0',
  color: '#334155'
};

const miniStats = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(180px, 220px))',
  gap: '16px',
  marginTop: '32px'
};

const statCard = {
  background: '#ffffff',
  padding: '20px',
  borderRadius: '20px',
  border: '1px solid #e2e8f0',
  boxShadow: '0 15px 35px rgba(15, 23, 42, 0.05)'
};

const statNumber = {
  display: 'block',
  fontWeight: 800,
  color: '#0f766e',
  fontSize: '20px'
};

const statLabel = {
  display: 'block',
  marginTop: '6px',
  color: '#64748b'
};

const rightPanel = {
  display: 'grid',
  placeItems: 'center',
  padding: '32px'
};

const card = {
  width: '100%',
  maxWidth: '440px',
  background: 'rgba(255,255,255,0.86)',
  border: '1px solid rgba(255,255,255,0.95)',
  backdropFilter: 'blur(14px)',
  borderRadius: '28px',
  padding: '36px',
  boxShadow: '0 25px 60px rgba(15, 23, 42, 0.12)'
};

const badge = {
  display: 'inline-block',
  padding: '8px 12px',
  borderRadius: '999px',
  background: '#ccfbf1',
  color: '#115e59',
  fontSize: '12px',
  fontWeight: 700,
  marginBottom: '16px'
};

const title = {
  margin: 0,
  fontSize: '30px',
  color: '#0f172a'
};

const subtitle = {
  marginTop: '10px',
  marginBottom: '24px',
  color: '#64748b',
  lineHeight: 1.6
};

const label = {
  display: 'block',
  marginBottom: '8px',
  marginTop: '14px',
  color: '#334155',
  fontWeight: 600
};

const input = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: '14px',
  border: '1px solid #dbe4ee',
  background: '#fff',
  outline: 'none',
  fontSize: '15px',
  marginBottom: '4px'
};

const primaryBtn = {
  width: '100%',
  marginTop: '18px',
  padding: '14px 16px',
  border: 'none',
  borderRadius: '14px',
  background: 'linear-gradient(135deg, #0f766e, #14b8a6)',
  color: '#fff',
  fontWeight: 700,
  fontSize: '15px',
  cursor: 'pointer',
  boxShadow: '0 16px 30px rgba(20, 184, 166, 0.25)'
};

const secondaryBtn = {
  marginTop: '18px',
  padding: '12px 16px',
  border: 'none',
  borderRadius: '14px',
  background: '#0f172a',
  color: '#fff',
  fontWeight: 600,
  cursor: 'pointer'
};

const errorBox = {
  marginTop: '14px',
  padding: '12px 14px',
  borderRadius: '12px',
  background: '#fef2f2',
  color: '#b91c1c',
  border: '1px solid #fecaca',
  fontSize: '14px'
};

const hintBox = {
  marginTop: '18px',
  padding: '14px',
  borderRadius: '14px',
  background: '#f8fafc',
  border: '1px solid #e2e8f0'
};

const hintText = {
  margin: 0,
  color: '#64748b',
  fontSize: '14px',
  lineHeight: 1.5
};