import { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

interface Coordenada {
  lat: number;
  lng: number;
}

interface Recorrido {
  ida: Coordenada[];
  vuelta: Coordenada[];
}

export default function MapaLineas() {
  const [recorrido, setRecorrido] = useState<Recorrido | null>(null);

  useEffect(() => {
    axios.get("http://localhost:3000/api/lineas/1/recorrido")
      .then(res => setRecorrido(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <MapContainer center={[-17.78, -63.18]} zoom={13} style={{ height: "100vh" }}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {recorrido?.ida && (
        <Polyline positions={recorrido.ida} />
      )}

      {recorrido?.vuelta && (
        <Polyline positions={recorrido.vuelta} />
      )}
    </MapContainer>
  );
}
