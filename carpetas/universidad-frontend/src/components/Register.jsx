import React, { useState } from 'react';
import { register } from '../services/authService';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    const res = await register(username, password);
    if (res.data.success) {
      alert('Registro exitoso');
    } else {
      alert('Error en registro');
    }
  };

  return (
    <div>
      <h2>Registro</h2>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Usuario" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" />
      <button onClick={handleRegister}>Registrarse</button>
    </div>
  );
};

export default Register;