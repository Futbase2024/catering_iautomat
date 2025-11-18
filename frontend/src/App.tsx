import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Dashboard } from './pages/dashboard/Dashboard';
import { Login } from './pages/auth/Login';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />

        {/* CRM */}
        <Route path="crm">
          <Route path="clients" element={<div>Clientes</div>} />
          <Route path="contacts" element={<div>Contactos</div>} />
        </Route>

        {/* Events */}
        <Route path="events">
          <Route path="calendar" element={<div>Calendario</div>} />
          <Route path="list" element={<div>Lista de Eventos</div>} />
          <Route path="venues" element={<div>Espacios</div>} />
        </Route>

        {/* Menus */}
        <Route path="menus">
          <Route path="dishes" element={<div>Platos</div>} />
          <Route path="menus" element={<div>Menús</div>} />
        </Route>

        {/* Inventory */}
        <Route path="inventory">
          <Route path="ingredients" element={<div>Ingredientes</div>} />
          <Route path="stock" element={<div>Stock</div>} />
        </Route>

        {/* Kitchen */}
        <Route path="kitchen">
          <Route path="production" element={<div>Producción</div>} />
          <Route path="orders" element={<div>Órdenes</div>} />
        </Route>

        {/* Logistics */}
        <Route path="logistics">
          <Route path="equipment" element={<div>Equipamiento</div>} />
          <Route path="load-sheets" element={<div>Hojas de Carga</div>} />
        </Route>

        {/* Analytics */}
        <Route path="analytics">
          <Route path="reports" element={<div>Reportes</div>} />
          <Route path="costs" element={<div>Costes</div>} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
