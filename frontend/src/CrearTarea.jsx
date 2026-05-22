import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://gestor-tareas-y0yz.onrender.com';

function CrearTarea({ alAgregarExitoso }) {
  const [pestana, setPestana] = useState('manual');
  const [formData, setFormData] = useState({ nombre: '', descripcion: '', asignadoA: '' });
  const [usuariosSistema, setUsuariosSistema] = useState([]);
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
  
  const [jsonRaw, setJsonRaw] = useState('');

  useEffect(() => {
    const obtenerUsuarios = async () => {
      try {
        // Usamos API_URL en lugar de localhost
        const res = await axios.get(`${API_URL}/api/auth/usuarios`);
        setUsuariosSistema(res.data);
      } catch (err) {
        console.error('Error al cargar usuarios:', err);
      }
    };
    obtenerUsuarios();
  }, []);

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) return;

    try {
      // Usamos API_URL en lugar de localhost
      await axios.post(`${API_URL}/api/tareas`, formData, { withCredentials: true });
      setMensaje({ texto: 'Tarea guardada y asignada con éxito', tipo: 'exito' });
      setFormData({ nombre: '', descripcion: '', asignadoA: '' });
      if (alAgregarExitoso) alAgregarExitoso();
    } catch (error) {
      setMensaje({ texto: 'Error al guardar la tarea', tipo: 'error' });
    }
  };

  const handleJsonSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: '', tipo: '' });

    if (!jsonRaw.trim()) {
      setMensaje({ texto: 'El campo de texto está vacío.', tipo: 'error' });
      return;
    }

    try {
      const jsonParseado = JSON.parse(jsonRaw);
      const tareasAEnviar = Array.isArray(jsonParseado) ? jsonParseado : [jsonParseado];

      // Usamos API_URL en lugar de localhost
      await axios.post(`${API_URL}/api/tareas/masivo`, { tareas: tareasAEnviar }, { withCredentials: true });

      setMensaje({ texto: `¡Éxito! Se registraron ${tareasAEnviar.length} tareas correctamente.`, tipo: 'exito' });
      setJsonRaw(''); 
      
      if (alAgregarExitoso) {
        setTimeout(() => alAgregarExitoso(), 1500);
      }
    } catch (error) {
      const errorServidor = error.response?.data?.error;
      setMensaje({ 
        texto: errorServidor || 'Error de sintaxis JSON. Revisa que tenga comillas dobles y corchetes correctos.', 
        tipo: 'error' 
      });
    }
  };

  return (
    // ... (El resto de tu JSX se mantiene igual)
    <div className="bg-vintage-card p-8 rounded-3xl shadow-xl border border-vintage-acento/10 max-w-2xl mx-auto">
      <div className="flex gap-4 border-b border-vintage-borde mb-6">
        <button 
          type="button" 
          onClick={() => { setPestana('manual'); setMensaje({ texto: '', tipo: '' }); }} 
          className={`pb-2 px-2 text-sm font-bold transition-all ${pestana === 'manual' ? 'border-b-2 border-vintage-acento text-vintage-acento' : 'text-vintage-borde hover:text-vintage-textoMuted'}`}
        >
          Entrada Manual
        </button>
        <button 
          type="button" 
          onClick={() => { setPestana('json'); setMensaje({ texto: '', tipo: '' }); }} 
          className={`pb-2 px-2 text-sm font-bold transition-all ${pestana === 'json' ? 'border-b-2 border-vintage-acento text-vintage-acento' : 'text-vintage-borde hover:text-vintage-textoMuted'}`}
        >
          Carga Masiva
        </button>
      </div>

      {mensaje.texto && (
        <div className={`p-4 rounded-xl text-sm text-center mb-4 font-medium ${mensaje.tipo === 'exito' ? 'bg-vintage-acento/10 text-vintage-acento' : 'bg-rose-50 text-rose-700 border border-rose-100'}`}>
          {mensaje.texto}
        </div>
      )}

      {pestana === 'manual' && (
        <form onSubmit={handleManualSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-vintage-textoMuted mb-2">Nombre de la tarea</label>
            <input type="text" value={formData.nombre} required onChange={(e) => setFormData({ ...formData, nombre: e.target.value })} className="w-full px-5 py-3 bg-white border border-vintage-borde rounded-2xl text-vintage-cafe focus:outline-none focus:ring-2 focus:ring-vintage-acento/30 transition-all shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-vintage-textoMuted mb-2">Descripción</label>
            <textarea value={formData.descripcion} rows="2" onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })} className="w-full px-5 py-3 bg-white border border-vintage-borde rounded-2xl text-vintage-cafe focus:outline-none focus:ring-2 focus:ring-vintage-acento/30 resize-none transition-all shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-vintage-textoMuted mb-2">Asignar a un miembro del equipo</label>
            <select value={formData.asignadoA} onChange={(e) => setFormData({ ...formData, asignadoA: e.target.value })} className="w-full px-4 py-3 bg-white border border-vintage-borde rounded-2xl text-vintage-cafe focus:outline-none focus:ring-2 focus:ring-vintage-acento/30 transition-all shadow-sm">
              <option value="">Asignar a mí</option>
              {usuariosSistema.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full py-3 mt-2 bg-vintage-acento text-vintage-bg font-bold rounded-2xl hover:bg-vintage-acento/90 active:scale-[0.99] transition-all shadow-md">Guardar y Asignar</button>
        </form>
      )}

      {pestana === 'json' && (
        <form onSubmit={handleJsonSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-vintage-textoMuted mb-2">
              Pega el bloque JSON con tus tareas
            </label>
            <textarea 
              value={jsonRaw}
              onChange={(e) => setJsonRaw(e.target.value)}
              placeholder={`[\n  { "nombre": "Nueva Tarea", "descripcion": "Detalle" }\n]`}
              rows="10" 
              className="w-full px-5 py-4 bg-white border border-vintage-borde rounded-2xl text-vintage-cafe font-mono text-xs focus:outline-none focus:ring-2 focus:ring-vintage-acento/30 transition-all shadow-sm resize-y" 
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3 mt-2 bg-vintage-acento text-vintage-bg font-bold rounded-2xl hover:bg-vintage-acento/90 active:scale-[0.99] transition-all shadow-md"
          >
            Procesar e Importar JSON
          </button>
        </form>
      )}
    </div>
  );
}

export default CrearTarea;