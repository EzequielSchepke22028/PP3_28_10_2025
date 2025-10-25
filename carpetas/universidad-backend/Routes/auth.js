const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../Models/Users');
const router = express.Router();

// 🔐 RUTA DE LOGIN
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log('📨 Login attempt for:', username);

    // 1. Buscar usuario por username
    const user = await User.findOne({ username });
    if (!user) {
      console.log('❌ User not found');
      return res.status(401).json({ 
        success: false,
        message: 'Usuario o contraseña incorrectos' 
      });
    }

    // 2. Verificar si está bloqueado
    if (user.isBlocked) {
      console.log('❌ User blocked');
      return res.status(401).json({ 
        success: false,
        message: 'Usuario bloqueado. Contacta al administrador.' 
      });
    }

    // 3. Verificar contraseña
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      // Incrementar intentos fallidos
      user.failedAttempts += 1;
      
      // Bloquear después de 3 intentos fallidos
      if (user.failedAttempts >= 3) {
        user.isBlocked = true;
        await user.save();
        return res.status(401).json({ 
          success: false,
          message: 'Usuario bloqueado por demasiados intentos fallidos' 
        });
      }
      
      await user.save();
      console.log('❌ Password incorrect. Attempts:', user.failedAttempts);
      return res.status(401).json({ 
        success: false,
        message: `Usuario o contraseña incorrectos. Intentos restantes: ${3 - user.failedAttempts}` 
      });
    }

    // 4. Resetear intentos fallidos en login exitoso
    user.failedAttempts = 0;
    await user.save();

    // 5. Generar token JWT
    const token = jwt.sign(
      { 
        userId: user._id, 
        username: user.username
      },
      process.env.JWT_SECRET || 'secreto-temporal-para-desarrollo',
      { expiresIn: '24h' }
    );

    console.log('✅ Login successful for:', user.username);

    // 6. Enviar respuesta
    res.json({
      success: true,
      message: 'Login exitoso',
      token: token,
      user: {
        id: user._id,
        username: user.username
      }
    });

  } catch (error) {
    console.error('💥 Login error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error del servidor' 
    });
  }
});

// 📝 RUTA DE REGISTRO
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log('📨 Register attempt for:', username);

    // 1. Verificar si el usuario ya existe
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'El usuario ya existe'
      });
    }

    // 2. Hashear la contraseña
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // 3. Crear nuevo usuario
    const user = new User({
      username,
      passwordHash,
      failedAttempts: 0,
      isBlocked: false
    });

    await user.save();

    console.log('✅ User registered:', user.username);

    // 4. Generar token automáticamente después del registro
    const token = jwt.sign(
      { 
        userId: user._id, 
        username: user.username
      },
      process.env.JWT_SECRET || 'secreto-temporal-para-desarrollo',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      token: token,
      user: {
        id: user._id,
        username: user.username
      }
    });

  } catch (error) {
    console.error('💥 Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Error del servidor'
    });
  }
});

module.exports = router;