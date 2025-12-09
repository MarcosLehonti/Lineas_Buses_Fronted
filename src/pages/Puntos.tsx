import { useEffect, useState } from "react";
import axios from "axios";

interface Punto {
  id: number;
  nombre: string;
  lat: number;
  lng: number;
}

export default function Puntos() {
  const [puntos, setPuntos] = useState<Punto[]>([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/puntos")
      .then(res => setPuntos(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Puntos</h1>
      <ul>
        {puntos.map(p => (
          <li key={p.id}>
            {p.nombre} — ({p.lat}, {p.lng})
          </li>
        ))}
      </ul>
    </div>
  );
}
