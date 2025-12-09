import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface Linea {
  idLinea: number;
  nombreLinea: string;
  colorLinea: string;
}

export default function Lineas() {
  const [lineas, setLineas] = useState<Linea[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/lineas")
      .then((res) => setLineas(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 🔥 Función para redirigir usando el ID de la línea
  const verRecorrido = (id: number) => {
    navigate(`/linea/${id}`);
  };

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        paddingTop: "40px",
      }}
    >
      <div style={{ width: "450px" }}>
        <h1 style={{ textAlign: "center" }}>Líneas de Micro</h1>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {lineas.map((l) => (
            <li
              key={l.idLinea}
              style={{
                background: "#f5f5f5",
                padding: "15px",
                margin: "15px 0",
                borderRadius: "10px",
                borderLeft: `10px solid ${l.colorLinea}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              }}
            >
              <div>
                <strong>{l.nombreLinea}</strong>
                <div style={{ fontSize: "14px", color: "#555" }}>
                  ID: {l.idLinea}
                </div>
              </div>

              {/* 🔵 BOTÓN PARA VER RECORRIDO */}
              <button
                onClick={() => verRecorrido(l.idLinea)}
                style={{
                  padding: "8px 15px",
                  border: "none",
                  background: "#007bff",
                  color: "white",
                  cursor: "pointer",
                  borderRadius: "6px",
                }}
              >
                Ver Recorrido
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
