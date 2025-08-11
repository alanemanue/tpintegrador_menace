import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import EventosList from './pages/EventosList';
import EventoDetalle from './pages/EventoDetalle';
import MisEventos from './pages/MisEventos';
import CrearEventoForm from './pages/CrearEventoForm';
import UbicacionesList from './pages/UbicacionesList';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/eventos" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/eventos" element={<EventosList />} />
      <Route path="/eventos/:id" element={<EventoDetalle />} />
      {isAuthenticated && (
        <>
          <Route path="/mis-eventos" element={<MisEventos />} />
          <Route path="/crear-evento" element={<CrearEventoForm />} />
          <Route path="/ubicaciones" element={<UbicacionesList />} />
        </>
      )}
      <Route path="*" element={<h2>Página no encontrada</h2>} />
    </Routes>
  );
}

export default App;
