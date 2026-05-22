import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';

function RutaProtegida({ children }) {
  // Traemos 'cargando' además de 'usuario'
  const { usuario, cargando } = useContext(AuthContext);

  // Mientras se esté validando la cookie en el backend, congelamos la pantalla
  // para evitar que rebote al login por error antes de tiempo
  if (cargando) {
    return null; // O puedes dejarlo en blanco, ya que el AuthContext ya muestra el mensaje de "Restaurando sesión..."
  }

  // Una vez que terminó de cargar, si no hay usuario real, ahora sí al Login
  if (!usuario) {
    return <Navigate to="/login" replace />; 
  }

  // Si hay usuario, adelante al módulo o dashboard
  return children;
}

export default RutaProtegida;