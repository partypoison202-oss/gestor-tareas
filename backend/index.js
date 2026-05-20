import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Configuración de CORS con Strict Credentials (OWASP)
const allowedOrigins = [
  'http://localhost:5173', // Tu frontend local de Vite
  'https://tu-app-frontend.vercel.app' // Tu futura URL de Vercel
];

app.use(cors({
  origin: function (origin, callback) {
    // Permitir peticiones sin origen (como Postman o peticiones del mismo servidor)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Bloqueado por políticas de CORS (N3x Security)'));
    }
  },
  credentials: true // OBLIGATORIO: Permite el intercambio de cookies entre dominios
}));

// 2. Middlewares básicos
app.use(express.json());
app.use(cookieParser());

// 3. Ruta de prueba
app.get('/api/ping', (req, res) => {
  res.json({ message: 'Conexión exitosa y segura', status: 'online' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor seguro corriendo en http://localhost:${PORT}`);
});