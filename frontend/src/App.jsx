import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Registro from './Registro';
import Login from './Login';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirigir la raíz directamente al Login por ahora */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
      </Routes>
    </Router>
  );
}

export default App;