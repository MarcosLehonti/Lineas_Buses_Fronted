import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const markerIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
});

export default function Calcular() {
  const [inicio, setInicio] = useState<{ lat: number; lng: number } | null>(null);
  const [destino, setDestino] = useState<{ lat: number; lng: number } | null>(null);

  const [resultado, setResultado] = useState<any>(null);

  const navigate = useNavigate();

  const SeleccionarPuntos = () => {
    useMapEvents({
      click(e) {
        if (!inicio) {
          setInicio({ lat: e.latlng.lat, lng: e.latlng.lng });
        } else if (!destino) {
          setDestino({ lat: e.latlng.lat, lng: e.latlng.lng });
        }
      },
    });
    return null;
  };

  const calcularRuta = async () => {
    if (!inicio || !destino) return alert("Selecciona inicio y destino");

    try {
      const res = await axios.post("http://localhost:3000/api/rutas/obtener-ruta", {
        inicio,
        destino,
      });

      setResultado(res.data);
    } catch (error) {
      console.error("Error:", error);
      alert("No se pudo calcular la ruta");
    }
  };

  const reiniciar = () => {
    setInicio(null);
    setDestino(null);
    setResultado(null);
  };

  const verRecorrido = (idLinea: number) => {
    navigate(`/linea/${idLinea}`);
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* HEADER */}
      <div style={{ padding: "20px", flexShrink: 0, zIndex: 10 }}>
        <h2>Calcular Ruta de Micros</h2>
        <p>Haz clic en el mapa para seleccionar:</p>
        <ul>
          <li><b>Primer clic:</b> Inicio</li>
          <li><b>Segundo clic:</b> Destino</li>
        </ul>
      </div>

      {/* MAPA OCUPA TODO */}
      <div style={{ flexGrow: 1, width: "100%", overflow: "hidden" }}>
        <MapContainer
          center={[-17.7832, -63.1821]}
          zoom={14}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <SeleccionarPuntos />

          {inicio && <Marker position={inicio} icon={markerIcon} />}
          {destino && <Marker position={destino} icon={markerIcon} />}
        </MapContainer>
      </div>

      {/* BOTONES */}
      <div
        style={{
          padding: "15px",
          background: "#fff",
          flexShrink: 0,
          borderTop: "1px solid #ddd",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <button
          onClick={calcularRuta}
          disabled={!inicio || !destino}
          style={{ padding: "10px 20px" }}
        >
          Calcular Ruta
        </button>

        <button onClick={reiniciar} style={{ padding: "10px 20px" }}>
          Reiniciar
        </button>
      </div>

      {/* RESULTADO — PANEL FLOTANTE */}
      {resultado && (
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "20px",
            width: "320px",
            maxHeight: "65vh",
            overflowY: "auto",
            background: "white",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            zIndex: 999,
          }}
        >
          <h3>Resultado:</h3>

          {resultado.tipo === "directa" ? (
            <>
              <h4>🚍 Ruta Directa Disponible</h4>
              <p><b>Línea:</b> {resultado.linea.nombreLinea}</p>
              <p><b>Color:</b> {resultado.linea.colorLinea}</p>
              <p><b>Inicio:</b> {resultado.inicio.descripcion}</p>
              <p><b>Destino:</b> {resultado.destino.descripcion}</p>

              <button
                style={{
                  marginTop: "10px",
                  padding: "10px 20px",
                  background: "#007bff",
                  color: "white",
                  width: "100%",
                }}
                onClick={() => verRecorrido(resultado.linea.idLinea)}
              >
                Ver Recorrido de la Línea
              </button>
            </>
          ) : (
            <>
              <h4>🔁 Ruta con Transbordo</h4>

              <p><b>Desde:</b> {resultado.desde.map((l: any) => l.nombreLinea).join(", ")}</p>
              <p><b>Hasta:</b> {resultado.hasta.map((l: any) => l.nombreLinea).join(", ")}</p>

              <div style={{ marginTop: "15px" }}>
                <h4>Ver recorridos:</h4>

                {resultado.desde.map((l: any) => (
                  <button
                    key={l.idLinea}
                    onClick={() => verRecorrido(l.idLinea)}
                    style={{
                      display: "block",
                      marginBottom: "10px",
                      padding: "10px 20px",
                      background: "#28a745",
                      color: "white",
                      width: "100%",
                    }}
                  >
                    Ver Recorrido de Línea {l.nombreLinea}
                  </button>
                ))}

                {resultado.hasta.map((l: any) => (
                  <button
                    key={l.idLinea}
                    onClick={() => verRecorrido(l.idLinea)}
                    style={{
                      display: "block",
                      marginBottom: "10px",
                      padding: "10px 20px",
                      background: "#6f42c1",
                      color: "white",
                      width: "100%",
                    }}
                  >
                    Ver Recorrido de Línea {l.nombreLinea}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
