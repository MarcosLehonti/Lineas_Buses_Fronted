import { useState } from "react";
import axios from "axios";

interface LineaCercana {
  id: number;
  nombre: string;
  distancia: number;
}

export default function LineasCercanas() {
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [lineas, setLineas] = useState<LineaCercana[]>([]);

  const buscar = () => {
    axios.get("http://localhost:3000/api/lineas/cercanas", {
      params: { lat, lng }
    })
      .then(res => setLineas(res.data))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h1>Líneas Cercanas</h1>

      <input
        type="number"
        placeholder="Latitud"
        value={lat}
        onChange={e => setLat(e.target.value)}
      />

      <input
        type="number"
        placeholder="Longitud"
        value={lng}
        onChange={e => setLng(e.target.value)}
      />

      <button onClick={buscar}>Buscar</button>

      <ul>
        {lineas.map(l => (
          <li key={l.id}>
            {l.nombre} — {l.distancia.toFixed(2)} km
          </li>
        ))}
      </ul>
    </div>
  );
}
