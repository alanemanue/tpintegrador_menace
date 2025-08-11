import React, { useState } from 'react';

const BuscadorEventos = ({ onBuscar }) => {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [tag, setTag] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onBuscar({ name, startDate, tag });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
      <input type="text" placeholder="Tag" value={tag} onChange={(e) => setTag(e.target.value)} />
      <button type="submit">Buscar</button>
    </form>
  );
};

export default BuscadorEventos;
