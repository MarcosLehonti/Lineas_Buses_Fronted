// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Páginas reales que tú ya tienes
import HomePage from "./pages/HomePage";
import Lineas from "./pages/Lineas";
import LineaRecorrido from "./pages/LineaRecorrido";
import LineasCercanas from "./pages/LineasCercanas";
import MapaLineas from "./pages/MapaLineas";
import Puntos from "./pages/Puntos";
import RutaOptima from "./pages/RutaOptima";
import RecorridoLinea from "./pages/RecorridoLinea"
import Calcular from "./pages/Calcular";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Inicio */}
        <Route path="/" element={<HomePage />} />

        {/* Listado de líneas */}
        <Route path="/lineas" element={<Lineas />} />

        {/* Recorrido específico */}
        <Route path="/lineas/:id/recorrido" element={<LineaRecorrido />} />

        {/* Buscar líneas cercanas */}
        <Route path="/lineas-cercanas" element={<LineasCercanas />} />

        {/* Ruta óptima */}
        <Route path="/ruta-optima" element={<RutaOptima />} />

        {/* Puntos generales */}
        <Route path="/puntos" element={<Puntos />} />

        {/* Mapa con líneas */}
        <Route path="/mapa-lineas" element={<MapaLineas />} />


        <Route path="/linea/:idLinea" element={<RecorridoLinea />} />


        {/* NUEVA RUTA: Calcular ruta entre dos puntos */}
        <Route path="/calcular" element={<Calcular />} />

      </Routes>
    </BrowserRouter>
  );
}
