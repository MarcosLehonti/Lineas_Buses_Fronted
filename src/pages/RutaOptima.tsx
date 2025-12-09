import { useState } from "react";
import axios from "axios";

interface RutaOptimaResponse {
  distancia: number;
  tiempo: number;
  puntos: { lat: number; lng: number }[];
}

export default function RutaOptima() {
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [ruta, setRuta] = useState<RutaOptimaResponse | null>(null);

  const calcularRuta = () => {
    axios.post("http://localhost:3000/api/rutas/optima", {
      origen,
      destino
    })
      .then(res => setRuta(res.data))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h1>Ruta Óptima</h1>

      <input
        type="text"
        placeholder="Punto origen"
        value={origen}
        onChange={(e) => setOrigen(e.target.value)}
      />

      <input
        type="text"
        placeholder="Punto destino"
        value={destino}
        onChange={(e) => setDestino(e.target.value)}
      />

      <button onClick={calcularRuta}>Calcular</button>

      {ruta && (
        <div>
          <p><strong>Distancia:</strong> {ruta.distancia} km</p>
          <p><strong>Tiempo estimado:</strong> {ruta.tiempo} min</p>

          <h3>Puntos del recorrido:</h3>
          <ul>
            {ruta.puntos.map((p, i) => (
              <li key={i}>
                ({p.lat}, {p.lng})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
