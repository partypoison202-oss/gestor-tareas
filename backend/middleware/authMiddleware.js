import jwt from 'jsonwebtoken';

export const verificarToken = (req, res, next) => {
  // Intentar leer el token desde las cookies
  const token = req.cookies?.auth_token;

  if (!token) {
    return res.status(401).json({ error: 'No hay token, autorización denegada' });
  }

  try {
    // Verificar el token con nuestra clave secreta
    const cifrado = jwt.verify(token, process.env.JWT_SECRET);
    req.user = cifrado; // Guardamos los datos del usuario (id, name) en la petición
    next(); // Le damos luz verde para continuar al siguiente método
  } catch (error) {
    return res.status(401).json({ error: 'Token no es válido' });
  }
};