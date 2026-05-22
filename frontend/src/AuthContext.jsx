import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://gestor-tareas-y0yz.onrender.com';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  const verificarSesion = async () => {
    try {
      const respuesta = await axios.get(`${API_URL}/api/auth/verificar`, {
        withCredentials: true 
      });
      setUsuario(respuesta.data);
    } catch (error) {
      setUsuario(null);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    verificarSesion();
  }, []);

  const loginGlobal = (datosUsuario) => setUsuario(datosUsuario);

  const logoutGlobal = async () => {
    try {
      await axios.post(`${API_URL}/api/auth/logout`, {}, { withCredentials: true });
    } catch (error) {
      console.error('Error al cerrar sesión en servidor:', error);
    } finally {
      setUsuario(null);
    }
  };

  return (
    <AuthContext.Provider value={{ usuario, loginGlobal, logoutGlobal, cargando }}>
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