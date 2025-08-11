import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MisEventos = () => {
  const [eventos, setEventos] = useState([]);

  const fetchMisEventos = async () => {
    const res = await axios.get('/api/event/', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setEventos(res.data.filter((e) => e.esCreador));
  };

  const handleEliminar = async (id) => {
    await axios.delete(`/api/event/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    fetchMisEventos();
  };

  useEffect(() => {
    fetchMisEventos();
  }, []);

  return (
    <div>
      {eventos.map((e) => (
        <div key={e.id}>
          <h3>{e.name}</h3>
          <button onClick={() => handleEliminar(e.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
};

export default MisEventos;
