import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, Polyline, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface Coordenada {
  lat: number;
  lng: number;
}

interface RecorridoRespuesta {
  idLinea: string;
  nombreLinea: string;
  colorLinea: string;
  ida: Coordenada[];
  vuelta: Coordenada[];
}

export default function RecorridoLinea() {
  const { idLinea } = useParams<{ idLinea: string }>();
  const [recorrido, setRecorrido] = useState<RecorridoRespuesta | null>(null);
  const [center, setCenter] = useState<[number, number]>([-17.78, -63.18]);

  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/lineas/${idLinea}/recorridos`)
      .then((res) => {
        const data = res.data;

        if (data.ida.length > 0) {
          setCenter([data.ida[0].lat, data.ida[0].lng]);
        } else if (data.vuelta.length > 0) {
          setCenter([data.vuelta[0].lat, data.vuelta[0].lng]);
        }

        setRecorrido(data);
      })
      .catch((err) => console.error("Error al cargar recorrido:", err));
  }, [idLinea]);

  const obtenerUbicacion = () => {
    if (!navigator.geolocation) {
      alert("La geolocalización no está soportada por tu navegador.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };

        setUserPosition(coords);
        setCenter([coords.lat, coords.lng]);
      },
      () => {
        alert("No se pudo obtener tu ubicación.");
      }
    );
  };

  if (!recorrido) return <h2>Cargando recorrido...</h2>;

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>

      {/* 🟦 MENÚ FLOTANTE MOVIDO A LA DERECHA ABAJO */}
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          zIndex: 1000,
          padding: "12px 16px",
          background: "white",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
          fontSize: "14px",
          fontWeight: "bold",
          minWidth: "160px",
        }}
      >
        <div>
          Línea:{" "}
          <span style={{ color: recorrido.colorLinea }}>
            {recorrido.nombreLinea}
          </span>
        </div>

        <div style={{ marginTop: "6px", display: "flex", flexDirection: "column", gap: "5px" }}>
          <span>
            <span
              style={{
                display: "inline-block",
                width: "12px",
                height: "12px",
                background: recorrido.colorLinea,
                marginRight: "6px",
              }}
            ></span>
            Ida
          </span>

          <span>
            <span
              style={{
                display: "inline-block",
                width: "12px",
                height: "12px",
                background: "blue",
                marginRight: "6px",
              }}
            ></span>
            Vuelta
          </span>
        </div>
      </div>

      {/* BOTÓN flotante */}
      <button
        onClick={obtenerUbicacion}
        style={{
          position: "absolute",
          zIndex: 1000,
          top: "20px",
          right: "20px",
          padding: "10px 15px",
          background: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Ver mi ubicación
      </button>

      <MapContainer center={center} zoom={15} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {recorrido.ida.length > 0 && (
          <Polyline positions={recorrido.ida} pathOptions={{ color: recorrido.colorLinea, weight: 4 }} />
        )}

        {recorrido.vuelta.length > 0 && (
          <Polyline positions={recorrido.vuelta} pathOptions={{ color: "blue", weight: 4 }} />
        )}

        {userPosition && (
          <Circle
            center={[userPosition.lat, userPosition.lng]}
            radius={50}
            pathOptions={{
              color: "blue",
              fillColor: "blue",
              fillOpacity: 0.5,
            }}
          />
        )}
      </MapContainer>
    </div>
  );
}
