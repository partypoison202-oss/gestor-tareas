import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'https://gestor-tareas-y0yz.onrender.com';

function Registro() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: '', tipo: '' });

    try {
      // Usamos API_URL en lugar de la dirección fija
      const respuesta = await axios.post(`${API_URL}/api/auth/register`, formData);
      setMensaje({ texto: respuesta.data.message, tipo: 'exito' });
      setFormData({ name: '', email: '', password: '' });
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Error al conectar con el servidor';
      setMensaje({ texto: errorMsg, tipo: 'error' });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-vintage-bg px-4 font-serif">
      <div className="w-full max-w-md p-10 space-y-8 bg-vintage-card rounded-3xl shadow-2xl border border-vintage-acento/10">
        
        <h2 className="text-4xl font-light text-center text-vintage-cafe tracking-tight">
          Crear <span className="font-bold text-vintage-acento">Cuenta</span>
        </h2>
        
        {/* Retroalimentación del estado de la petición */}
        {mensaje.texto && (
          <div className={`p-4 rounded-xl text-sm text-center font-medium ${
            mensaje.tipo === 'exito' 
              ? 'bg-vintage-acento/10 text-vintage-acento border border-vintage-acento/20' 
              : 'bg-rose-50 text-rose-700 border border-rose-200'
          }`}>
            {mensaje.texto}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-vintage-textoMuted mb-2">Nombre completo</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required
              className="w-full px-5 py-3 bg-white border border-vintage-borde rounded-2xl text-vintage-cafe placeholder-vintage-borde/90 focus:outline-none focus:ring-2 focus:ring-vintage-acento/30 focus:border-vintage-acento transition-all shadow-sm" 
              placeholder="Tu nombre completo" 
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-vintage-textoMuted mb-2">Correo electrónico</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required
              className="w-full px-5 py-3 bg-white border border-vintage-borde rounded-2xl text-vintage-cafe placeholder-vintage-borde/90 focus:outline-none focus:ring-2 focus:ring-vintage-acento/30 focus:border-vintage-acento transition-all shadow-sm" 
              placeholder="ejemplo@correo.com" 
            /> 
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-vintage-textoMuted mb-2">Contraseña</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              required
              className="w-full px-5 py-3 bg-white border border-vintage-borde rounded-2xl text-vintage-cafe placeholder-vintage-borde/90 focus:outline-none focus:ring-2 focus:ring-vintage-acento/30 focus:border-vintage-acento transition-all shadow-sm" 
              placeholder="••••••••" 
            />
          </div>
          
          <button 
            type="submit"
            className="w-full py-4 px-6 bg-vintage-acento hover:bg-vintage-acento/90 active:scale-[0.97] text-vintage-bg font-bold rounded-2xl shadow-xl shadow-vintage-acento/20 transition-all duration-200 mt-4"
          >
            Registrarse
          </button>
          
          <p className="text-center text-sm text-vintage-textoMuted mt-4">
            ¿Ya tienes cuenta? <Link to="/login" className="text-vintage-acento font-bold hover:underline">Inicia sesión aquí</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Registro;