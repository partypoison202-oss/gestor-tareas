import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { verificarToken } from '../middleware/authMiddleware.js';

// 1. PRIMERO declaramos el enrutador
const router = express.Router();

// 2. AHORA SÍ definimos todas las rutas usando 'router'
// Ruta para verificar si la sesión sigue activa al refrescar (GET /api/auth/verificar)
router.get('/verificar', verificarToken, async (req, res) => {
  try {
    // req.user viene del middleware si el token fue válido
    const usuario = await User.findById(req.user.id).select('-password');
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ error: 'Error de servidor' });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validacion de campos 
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
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // token
    const token = jwt.sign(
      { id: user._id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: false, // false para desarrollo local
      sameSite: 'lax', // lax para desarrollo local
      maxAge: 24 * 60 * 60 * 1000 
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
    secure: false,
    sameSite: 'lax'
  });
  res.json({ message: 'Sesión cerrada correctamente' });
});

// Obtener todos los usuarios registrados (para asignación de tareas)
router.get('/usuarios', async (req, res) => {
  try {
    const usuarios = await User.find({}, '_id name');
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la lista de usuarios' });
  }
});

export default router;