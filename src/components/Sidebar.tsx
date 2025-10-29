import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  HouseDoorFill,
  PersonFill,
  JournalMedical,
  Calendar2EventFill,
  Clipboard2Plus,
  BoxFill,
  Receipt,
} from 'react-bootstrap-icons';

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-light border-end vh-100 p-3" style={{ width: 240 }}>
      <h5 className="fw-bold mb-4">Veterinaria</h5>

      <nav className="nav flex-column">
        <NavLink to="/" className="nav-link" end>
          <HouseDoorFill className="me-2" /> Inicio
        </NavLink>

        <NavLink to="/clientes" className="nav-link">
          <PersonFill className="me-2" /> Clientes
        </NavLink>

        <NavLink to="/mascotas" className="nav-link">
          <JournalMedical className="me-2" /> Mascotas
        </NavLink>

        <NavLink to="/citas" className="nav-link">
          <Calendar2EventFill className="me-2" /> Citas
        </NavLink>

        <NavLink to="/consultas" className="nav-link">
          <Clipboard2Plus className="me-2" /> Consultas
        </NavLink>

        <NavLink to="/productos" className="nav-link">
          <BoxFill className="me-2" /> Productos
        </NavLink>

        <NavLink to="/facturas" className="nav-link">
          <Receipt className="me-2" /> Facturación
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
