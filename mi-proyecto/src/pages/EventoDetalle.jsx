import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const EventoDetalle = () => {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);

  const fetchEvento = async () => {
    const res = await axios.get(`/api/event/${id}`);
    setEvento(res.data);
  };

  useEffect(() => {
    fetchEvento();
  }, [id]);

  const handleInscripcion = async () => {
    await axios.post(`/api/event/${id}/enrollment/`, {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    fetchEvento();
  };

  const handleCancelacion = async () => {
    await axios.delete(`/api/event/${id}/enrollment/`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    fetchEvento();
  };

  if (!evento) return <p>Cargando...</p>;

  return (
    <div>
      <h2>{evento.name}</h2>
      <p>{evento.description}</p>
      <p>Fecha: {new Date(evento.date).toLocaleDateString()}</p>
      <p>Precio: ${evento.price}</p>
      <p>Provincia: {evento.province}</p>
      <p>Localidad: {evento.city}</p>
      <p>Tags: {evento.tags?.join(', ')}</p>
      <p>Creador: {evento.creator?.name}</p>
      <button onClick={handleInscripcion}>Inscribirse</button>
      <button onClick={handleCancelacion}>Cancelar inscripción</button>
    </div>
  );
};

export default EventoDetalle;