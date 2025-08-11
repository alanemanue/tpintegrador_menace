import React from 'react';

const EventoCard = ({ evento }) => {
  return (
    <div className="evento-card">
      <h3>{evento.name}</h3>
      <p>{evento.description}</p>
      <p>Fecha: {new Date(evento.date).toLocaleDateString()}</p>
      <p>Precio: ${evento.price}</p>
      <p>Lugar: {evento.location}</p>
      <p>Capacidad: {evento.capacity}</p>
    </div>
  );
};

export default EventoCard;