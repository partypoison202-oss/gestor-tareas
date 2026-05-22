import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../AuthContext'; 
import axios from 'axios';

export function useDashboard() {
  const { usuario, logoutGlobal } = useContext(AuthContext);
  const [tareas, setTareas] = useState([]);
  const [cargandoTareas, setCargandoTareas] = useState(true);
  const [seccionActual, setSeccionActual] = useState('lista');

  const obtenerTareas = async () => {
    try {
      const respuesta = await axios.get('http://localhost:5000/api/tareas', { withCredentials: true });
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
      const respuesta = await axios.put(`http://localhost:5000/api/tareas/${id}`, 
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
      await axios.delete(`http://localhost:5000/api/tareas/${id}`, { withCredentials: true });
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