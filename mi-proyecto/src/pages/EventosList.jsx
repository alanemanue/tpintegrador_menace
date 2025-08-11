import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EventoCard from '../components/EventoCard';
import BuscadorEventos from '../components/BuscadorEventos';

const EventosList = () => {
  const [eventos, setEventos] = useState([]);
  const [page, setPage] = useState(1);

  const fetchEventos = async (params = {}) => {
    const res = await axios.get('/api/event/', {
      params: { page, ...params },
    });
    setEventos(res.data);
  };

  useEffect(() => {
    fetchEventos();
  }, [page]);

  return (
    <div>
      <BuscadorEventos onBuscar={fetchEventos} />
      {eventos.map((e) => (
        <EventoCard key={e.id} evento={e} />
      ))}
      <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>Anterior</button>
      <button onClick={() => setPage((p) => p + 1)}>Siguiente</button>
    </div>
  );
};

export default EventosList;
