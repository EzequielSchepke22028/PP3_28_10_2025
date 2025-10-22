const jwt = require('jsonwebtoken');
const User = require('../Models/Users');

const auth = async (req, res, next) => {
  try {
    // Obtener el token del header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Acceso denegado. No hay token proporcionado.' });
    }

    // Verificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Buscar el usuario y adjuntar a la request
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ error: 'Token no válido. Usuario no encontrado.' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token no válido.' });
  }
};

module.exports = auth;