import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

/* Importa las páginas —cuando no estén listas pon placeholders temporales */
import ClientesList from './pages/Clientes/ClientesList';
import MascotasList from './pages/Mascotas/MascotasList';
import CitasList from './pages/Citas/CitasList';
import ConsultasList from './pages/Consultas/ConsultasList';
import ProductosList from './pages/Productos/ProductosList';
import FacturasList from './pages/Facturacion/FacturasList';
import Home from './pages/Home';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clientes" element={<ClientesList />} />
          <Route path="/mascotas" element={<MascotasList />} />
          <Route path="/citas" element={<CitasList />} />
          <Route path="/consultas" element={<ConsultasList />} />
          <Route path="/productos" element={<ProductosList />} />
          <Route path="/facturas" element={<FacturasList />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
