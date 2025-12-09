import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link } from "react-router-dom";
import MapView from "../components/MapView";

const HomePage: React.FC = () => {
  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null);

  const obtenerUbicacion = () => {
    if (!navigator.geolocation) {
      alert("La geolocalización no está soportada en este navegador.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        alert("No se pudo obtener la ubicación.");
      }
    );
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* HEADER (TÍTULO + BOTONES + LEYENDA) */}
      <Box
        sx={{
          flexShrink: 0,
          textAlign: "center",
          p: 2,
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          Bienvenido a Microbuses SCZ
        </Typography>

        <Typography variant="h6" color="text.secondary" paragraph>
          Encuentra las rutas de micros en Santa Cruz de la Sierra
        </Typography>

        <Box
          sx={{
            mt: 2,
            mb: 2,
            display: "flex",
            gap: 2,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Button variant="contained" color="primary" component={Link} to="/lineas" size="large">
            Ver Líneas
          </Button>

          <Button variant="outlined" component={Link} to="/ruta-optima" size="large">
            Ruta Óptima
          </Button>

          <Button variant="outlined" component={Link} to="/lineas-cercanas" size="large">
            Líneas Cercanas
          </Button>

          {/* NUEVO BOTÓN — OBTENER UBICACIÓN */}
          <Button
            variant="contained"
            color="success"
            size="large"
            onClick={obtenerUbicacion}
          >
            Obtener ubicación actual
          </Button>
        </Box>

        {/* Leyenda */}
        <Box sx={{ maxWidth: "700px", margin: "0 auto" }}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">Leyenda de colores del recorrido</Typography>
            </AccordionSummary>

            <AccordionDetails>
              <Box sx={{ pl: 1 }}>
                <Typography>
                  🔴 <strong>Rojo:</strong> Recorrido de ida
                </Typography>
                <Typography>
                  🔵 <strong>Azul:</strong> Recorrido de vuelta
                </Typography>
              </Box>
            </AccordionDetails>
          </Accordion>
        </Box>
      </Box>

      {/* MAPA — OCUPA TODO EL RESTO DE LA PANTALLA */}
      <Box
        sx={{
          flexGrow: 1,
          width: "100%",
          overflow: "hidden",
        }}
      >
        <MapView
          lat={-17.7833}
          lng={-63.1821}
          zoom={13}
          userPosition={userPosition}  
        />
      </Box>
    </Box>
  );
};

export default HomePage;
