import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import RutaProtegida from './RutaProtegida';
import Registro from './Registro';
import Login from './Login';
import Dashboard from './Dashboard'; // <-- 1. Importamos el componente real

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          
          {/* 2. Reemplazamos el viejo mockup por nuestro nuevo Dashboard */}
          <Route path="/dashboard" element={
            <RutaProtegida>
              <Dashboard />
            </RutaProtegida>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;