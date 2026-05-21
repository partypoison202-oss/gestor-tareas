import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validacion de camos 
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ error: 'El correo ya está registrado' });
    }

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json({ message: 'Usuario registrado con éxito. Ya puedes iniciar sesión.' });
  } catch (error) {

    res.status(500).json({ error: 'Error en el servidor al registrar usuario' });
  }
});

// endpoint login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      // Mensaje genérico por seguridad (No decir si el correo o la contraseña falló específicamente)
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // token
    const token = jwt.sign(
      { id: user._id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.cookie('auth_token', token, {
      httpOnly: true, // Crucial: Impide acceso desde JavaScript (Previene XSS)
      secure: process.env.NODE_ENV === 'production', // True solo en producción (Exige HTTPS)
      sameSite: 'none', // Obligatorio para comunicación Vercel <-> Render
      maxAge: 24 * 60 * 60 * 1000 // 1 día de duración
    });

    res.json({
      message: 'Login exitoso',
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor durante el login' });
  }
});

// endpoint logout
router.post('/logout', (req, res) => {
  res.clearCookie('auth_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'none'
  });
  res.json({ message: 'Sesión cerrada correctamente' });
});

export default router;