import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Home from './pages/Home'; // Importamos el Home real
import DetallePropiedad from './pages/DetallePropiedad'; // Importamos el Detalle
import PanelHuesped from './pages/PanelHuesped';
import PanelAnfitrion from './pages/PanelAnfitrion';
import NuevaPropiedad from './pages/NuevaPropiedad';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow bg-gray-50">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            {/* Ruta dinámica que captura el ID de la propiedad */}
            <Route path="/propiedades/:id" element={<DetallePropiedad />} />
            <Route path="/mis-viajes" element={<PanelHuesped />} />
            <Route path="/panel-anfitrion" element={<PanelAnfitrion />} />
            <Route path="/propiedades/nueva" element={<NuevaPropiedad />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;