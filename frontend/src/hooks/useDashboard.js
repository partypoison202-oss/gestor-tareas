import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../AuthContext'; 
import axios from 'axios';

// Detectamos la URL base
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function useDashboard() {
  const { usuario, logoutGlobal } = useContext(AuthContext);
  const [tareas, setTareas] = useState([]);
  const [cargandoTareas, setCargandoTareas] = useState(true);
  const [seccionActual, setSeccionActual] = useState('lista');

  const obtenerTareas = async () => {
    try {
      // Usamos API_URL
      const respuesta = await axios.get(`${API_URL}/api/tareas`, { withCredentials: true });
      setTareas(respuesta.data);
      setCargandoTareas(false);
    } catch (error) {
      console.error('Error al traer las tareas:', error);
      setCargandoTareas(false);
    }
  };

  useEffect(() => {
    obtenerTareas();
  }, []);

  const toggleTarea = async (id, estadoActual) => {
    try {
      // Usamos API_URL
      const respuesta = await axios.put(`${API_URL}/api/tareas/${id}`, 
        { completada: !estadoActual }, { withCredentials: true }
      );
      setTareas(tareas.map(t => t._id === id ? respuesta.data : t));
    } catch (error) {
      console.error(error);
    }
  };

  const eliminarTarea = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('¿Eliminar esta tarea?')) return;
    try {
      // Usamos API_URL
      await axios.delete(`${API_URL}/api/tareas/${id}`, { withCredentials: true });
      setTareas(tareas.filter(t => t._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return {
    usuario,
    logoutGlobal,
    tareas,
    cargandoTareas,
    seccionActual,
    setSeccionActual,
    obtenerTareas,
    toggleTarea,
    eliminarTarea
  };
}