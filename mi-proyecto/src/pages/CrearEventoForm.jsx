import React, { useState } from 'react';
import axios from 'axios';

const CrearEventoForm = () => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    date: '',
    price: 0,
    location: '',
    capacity: 0,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || form.price < 0 || form.capacity < 0) return;
    await axios.post('/api/event/', form, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" />
      <input name="description" value={form.description} onChange={handleChange} placeholder="Descripción" />
      <input name="date" type="date" value={form.date} onChange={handleChange} />
      <input name="price" type="number" value={form.price} onChange={handleChange} />
      <input name="location" value={form.location} onChange={handleChange} placeholder="Lugar" />
      <input name="capacity" type="number" value={form.capacity} onChange={handleChange} />
      <button type="submit">Crear evento</button>
    </form>
  );
};

export default CrearEventoForm;
