import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UbicacionesList = () => {
  const [ubicaciones, setUbicaciones] = useState([]);
  const [nuevaUbicacion, setNuevaUbicacion] = useState('');

  const fetchUbicaciones = async () => {
    const res = await axios.get('/api/event-location', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setUbicaciones(res.data);
  };

  const handleAgregar = async () => {
    await axios.post('/api/event-location', { name: nuevaUbicacion }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setNuevaUbicacion('');
    fetchUbicaciones();
  };

  const handleEliminar = async (id) => {
    await axios.delete(`/api/event-location/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    fetchUbicaciones();
  };

  useEffect(() => {
    fetchUbicaciones();
  }, []);

  return (
    <div>
      <input value={nuevaUbicacion} onChange={(e) => setNuevaUbicacion(e.target.value)} placeholder="Nueva ubicación" />
      <button onClick={handleAgregar}>Agregar</button>
      <ul>
        {ubicaciones.map((u) => (
          <li key={u.id}>
            {u.name} <button onClick={() => handleEliminar(u.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UbicacionesList;
