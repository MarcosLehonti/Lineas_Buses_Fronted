import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

interface Coordenada {
  lat: number;
  lng: number;
}

export default function RecorridoLinea() {
  const { id } = useParams<{ id: string }>();
  const [coords, setCoords] = useState<Coordenada[]>([]);
  const [center, setCenter] = useState<[number, number]>([-17.78, -63.18]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/lineas/${id}/recorrido`)
      .then((res) => {
        const puntos = res.data.puntos;

        if (!puntos || puntos.length === 0) return;

        // Convertir latitud/longitud a formato Leaflet
        const parsed = puntos.map((p: any) => ({
          lat: parseFloat(p.latitud),
          lng: parseFloat(p.longitud),
        }));

        setCoords(parsed);

        // Centrar el mapa en el primer punto
        setCenter([parsed[0].lat, parsed[0].lng]);
      })
      .catch((err) => console.error("Error al cargar recorrido:", err));
  }, [id]);

  return (
    <div style={{ height: "100vh" }}>
      <h2 style={{ textAlign: "center" }}>Recorrido Línea {id}</h2>

      <MapContainer
        center={center}
        zoom={15}
        style={{ height: "90%" }}
      >
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {coords.length > 0 && (
          <Polyline
            positions={coords}
            pathOptions={{ color: "green", weight: 4 }}
          />
        )}
      </MapContainer>
    </div>
  );
}
