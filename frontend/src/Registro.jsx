import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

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
      const respuesta = await axios.post('http://localhost:5000/api/auth/register', formData);
      setMensaje({ texto: respuesta.data.message, tipo: 'exito' });
      setFormData({ name: '', email: '', password: '' });
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Error al conectar con el servidor';
      setMensaje({ texto: errorMsg, tipo: 'error' });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F5DC] px-4 font-serif">
      <div className="w-full max-w-md p-10 space-y-8 bg-[#FAF9F6] rounded-3xl shadow-2xl border border-[#8B4513]/10">
        
        <h2 className="text-4xl font-light text-center text-[#4E342E] tracking-tight">
          Crear <span className="font-bold text-[#8B4513]">Cuenta</span>
        </h2>
        
        {mensaje.texto && (
          <div className={`p-4 rounded-xl text-sm text-center font-medium ${
            mensaje.tipo === 'exito' 
              ? 'bg-[#8B4513]/10 text-[#8B4513] border border-[#8B4513]/20' 
              : 'bg-rose-50 text-rose-700 border border-rose-200'
          }`}>
            {mensaje.texto}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#5D4037] mb-2">Nombre completo</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required
              className="w-full px-5 py-3 bg-white border border-[#D7CCC8] rounded-2xl text-[#3E2723] placeholder-[#A1887F] focus:outline-none focus:ring-2 focus:ring-[#8B4513]/30 focus:border-[#8B4513] transition-all" 
              placeholder="Tu nombre completo" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#5D4037] mb-2">Correo electrónico</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required
              className="w-full px-5 py-3 bg-white border border-[#D7CCC8] rounded-2xl text-[#3E2723] placeholder-[#A1887F] focus:outline-none focus:ring-2 focus:ring-[#8B4513]/30 focus:border-[#8B4513] transition-all" 
              placeholder="ejemplo@correo.com" /> 
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#5D4037] mb-2">Contraseña</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required
              className="w-full px-5 py-3 bg-white border border-[#D7CCC8] rounded-2xl text-[#3E2723] placeholder-[#A1887F] focus:outline-none focus:ring-2 focus:ring-[#8B4513]/30 focus:border-[#8B4513] transition-all" 
              placeholder="••••••••" />
          </div>
          
          <button type="submit"
            className="w-full py-4 px-6 bg-[#8B4513] hover:bg-[#622B14] active:scale-[0.97] text-[#F5F5DC] font-bold rounded-2xl shadow-xl shadow-[#8B4513]/20 transition-all duration-200 mt-4">
            Registrarse
          </button>
            <p className="text-center text-sm text-[#5D4037] mt-4">
            ¿Ya tienes cuenta? <Link to="/login" className="text-[#8B4513] font-bold hover:underline">Inicia sesión aquí</Link>
            </p>
        </form>
      </div>
    </div>
  );
}

export default Registro;