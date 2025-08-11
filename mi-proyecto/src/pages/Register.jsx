import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Todos los campos son obligatorios');
      return;
    }
    try {
      await axios.post('/api/user/register', formData);
      setSuccess('Registro exitoso');
      setError('');
    } catch (err) {
      setError('Error en el registro');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Nombre" />
      <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Contraseña" />
      <button type="submit">Registrarse</button>
      {error && <p>{error}</p>}
      {success && <p>{success}</p>}
    </form>
  );
};

export default Register;
