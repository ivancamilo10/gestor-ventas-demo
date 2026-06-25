import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">GV</div>
        <div>
          <h2>Gestor Ventas</h2>
          <p>Demo comercial</p>
        </div>
      </div>

      <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Dashboard
      </NavLink>
      <NavLink to="/productos" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Productos
      </NavLink>
      <NavLink to="/clientes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Clientes
      </NavLink>
      <NavLink to="/ventas" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
  Historial de ventas
</NavLink>
      <NavLink to="/ventas/nueva" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Nueva venta
      </NavLink>
      <NavLink to="/reportes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Reportes
      </NavLink>
    </aside>
  );
}