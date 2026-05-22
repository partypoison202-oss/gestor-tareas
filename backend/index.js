import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import tareaRoutes from './routes/tareaRoutes.js'; // <-- 1. Importamos las nuevas rutas de tareas

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Conectar a la Base de Datos
connectDB();

// Configuración de CORS
const allowedOrigins = ['http://localhost:5173']; // Agregar url de vercel
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Bloqueado por CORS'));
    }
  },
  credentials: true // Permite procesar cookies
}));

app.use(express.json());
app.use(cookieParser());

// Vincular Rutas
app.use('/api/auth', authRoutes);
app.use('/api/tareas', tareaRoutes); // <-- 2. Registramos el endpoint /api/tareas

app.get('/api/ping', (req, res) => {
  res.json({ message: 'Conexión exitosa y segura', status: 'online' });
});

app.listen(PORT, () => {
  console.log(`servidor corriendo`);
});