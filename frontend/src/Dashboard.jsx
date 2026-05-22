import { useDashboard } from './hooks/useDashboard'; 
import CrearTarea from './CrearTarea'; 

function Dashboard() {
  const {
    usuario,
    logoutGlobal,
    tareas,
    cargandoTareas,
    seccionActual,
    setSeccionActual,
    obtenerTareas,
    toggleTarea,
    eliminarTarea
  } = useDashboard();

  return (
    <div className="min-h-screen bg-vintage-bg font-serif text-vintage-cafe">
      {/* Navbar */}
      <nav className="bg-vintage-card border-b border-vintage-acento/10 px-6 py-4 shadow-sm flex justify-between items-center">
        <div className="flex items-center gap-8">
          <div className="flex gap-2">
            <button onClick={() => setSeccionActual('lista')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${seccionActual === 'lista' ? 'bg-vintage-acento text-vintage-bg' : 'hover:bg-vintage-acento/10 text-vintage-textoMuted'}`}>
              Mis Tareas
            </button>
            <button onClick={() => setSeccionActual('crear')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${seccionActual === 'crear' ? 'bg-vintage-acento text-vintage-bg' : 'hover:bg-vintage-acento/10 text-vintage-textoMuted'}`}>
              Nueva Tarea
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img 
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(usuario?.name || 'User')}&radius=50&backgroundColor=bcaaa4`} 
              alt="Mi Perfil" 
              className="w-8 h-8 rounded-full border-2 border-vintage-acento/30 bg-white shadow-sm"
            />
            <span className="text-sm font-semibold">
              Hola, <span className="text-vintage-acento font-bold">{usuario?.name}</span>
            </span>
          </div>
          <button onClick={logoutGlobal} className="px-4 py-2 text-rose-700 hover:bg-rose-50 border border-rose-200 text-xs font-bold rounded-xl transition-colors">
            Cerrar Sesión
          </button>
        </div>
      </nav>


      <main className="max-w-4xl mx-auto p-6 mt-8">
        {seccionActual === 'crear' ? (
          <CrearTarea alAgregarExitoso={() => { obtenerTareas(); setSeccionActual('lista'); }} />
        ) : (
          <div className="bg-vintage-card p-8 rounded-3xl shadow-xl border border-vintage-acento/10">
            <h3 className="text-xl font-semibold mb-6 text-vintage-textoMuted">Mis Tareas</h3>
            <div className="space-y-3">
              {cargandoTareas ? (
                <p className="text-center text-vintage-borde py-4 animate-pulse">Cargando...</p>
              ) : tareas.length === 0 ? (
                <p className="text-center text-vintage-borde py-4">No tienes tareas registradas.</p>
              ) : (
                tareas.map(tarea => (
                  <div key={tarea._id} onClick={() => toggleTarea(tarea._id, tarea.completada)}
                    className="flex items-center justify-between p-5 bg-white border border-vintage-borde/60 rounded-2xl cursor-pointer hover:border-vintage-acento/40 transition-all shadow-sm group">
                    
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors mt-1 flex-shrink-0 ${
                        tarea.completada ? 'bg-vintage-acento border-vintage-acento' : 'border-vintage-borde'
                      }`}>
                        {tarea.completada && <span className="text-white text-xs">✓</span>}
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className={`text-base font-semibold ${tarea.completada ? 'line-through text-vintage-borde' : 'text-vintage-cafe'}`}>
                          {tarea.nombre}
                        </h4>
                        {tarea.descripcion && (
                          <p className={`text-sm ${tarea.completada ? 'line-through text-vintage-borde/70' : 'text-vintage-textoMuted'}`}>
                            {tarea.descripcion}
                          </p>
                        )}
                        
                        <div className="flex flex-wrap gap-2 pt-1.5">
                          {/* Creador */}
                          <div className="flex items-center gap-1.5 text-[10px] px-2.5 py-0.5 bg-vintage-borde/40 text-vintage-textoMuted' rounded-full font-sans font-medium shadow-sm">
                            <img 
                              src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(tarea.usuario?.name || 'Sistema')}&radius=50&backgroundColor=d7ccc8`} 
                              alt="Avatar creador" 
                              className="w-3.5 h-3.5 rounded-full border border-vintage-textoMuted/20 bg-white"
                            />
                            <span>Por: {tarea.usuario?.name || 'Sistema'}</span>
                          </div>
                          
                          {tarea.asignadoA && (
                            <div className="flex items-center gap-1.5 text-[10px] px-2.5 py-0.5 bg-sky-50 text-sky-700 border border-sky-100 rounded-full font-sans font-semibold shadow-sm">
                              <img 
                                src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(tarea.asignadoA.name)}&radius=50&backgroundColor=b3e5fc`} 
                                alt="Avatar asignado" 
                                className="w-3.5 h-3.5 rounded-full border border-sky-200 bg-white"
                              />
                              <span>Asignado a: {tarea.asignadoA.name}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <button onClick={(e) => eliminarTarea(e, tarea._id)}
                      className="px-3 py-1 text-rose-400 hover:text-rose-700 text-xs font-semibold rounded-lg hover:bg-rose-50 opacity-80 group-hover:opacity-100 transition-all flex-shrink-0">
                      Eliminar
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;