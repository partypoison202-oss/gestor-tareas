import { createContext, useState, useEffect } from 'react';
import axios from 'axios'; // Importamos Axios para conectar con el Backend

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // NUEVO: Función para validar la cookie existente en el navegador
  const verificarSesion = async () => {
    try {
      const respuesta = await axios.get('http://localhost:5000/api/auth/verificar', {
        withCredentials: true // OBLIGATORIO para enviar las cookies seguras al servidor
      });
      
      // Si el backend dice que el token es válido, guardamos al usuario
      setUsuario(respuesta.data);
    } catch (error) {
      // Si no hay cookie, expiró o hubo error, nos aseguramos de que el estado esté limpio
      setUsuario(null);
    } finally {
      // Pase lo que pase, dejamos de cargar para desbloquear la app
      setCargando(false);
    }
  };

  useEffect(() => {
    verificarSesion(); // Se ejecuta automáticamente una sola vez al montar/refrescar la app
  }, []);

  const loginGlobal = (datosUsuario) => setUsuario(datosUsuario);

  // AJUSTE: Modificamos el logout para que también borre la cookie en el Backend
  const logoutGlobal = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true });
    } catch (error) {
      console.error('Error al cerrar sesión en servidor:', error);
    } finally {
      setUsuario(null); // Pase lo que pase en el backend, limpiamos el estado en el cliente
    }
  };

  return (
    <AuthContext.Provider value={{ usuario, loginGlobal, logoutGlobal, cargando }}>
      {/* Mientras 'cargando' sea true, mostramos una pantalla limpia de espera 
        para evitar que las rutas protegidas reboten al usuario al Login por error.
      */}
      {cargando ? (
        <div className="min-h-screen bg-[#F5F5DC] flex items-center justify-center font-serif">
          <p className="text-[#8B4513] animate-pulse font-bold">Restaurando sesión...</p>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};