import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import { Icon } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapViewProps {
  lat: number;
  lng: number;
  zoom?: number;
  userPosition?: { lat: number; lng: number; accuracy?: number } | null;
}

const markerIcon = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [32, 32],
});

// Ícono azul estilo Google Maps
const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/147/147144.png", // PIN AZUL
  iconSize: [45, 45],
  iconAnchor: [22, 45],
});

const MapView = ({ lat, lng, zoom = 13, userPosition }: MapViewProps) => {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Marcador principal */}
        <Marker position={[lat, lng]} icon={markerIcon}>
          <Popup>Ubicación seleccionada</Popup>
        </Marker>

        {/* === MARCADOR + CÍRCULO AZUL DEL USUARIO === */}
        {userPosition && (
          <>
            <Marker
              position={[userPosition.lat, userPosition.lng]}
              icon={userIcon}
            >
              <Popup>📍 Estás aquí</Popup>
            </Marker>

            <Circle
              center={[userPosition.lat, userPosition.lng]}
              radius={userPosition.accuracy || 50}
              pathOptions={{
                color: "#3b82f6",
                fillColor: "#60a5fa",
                fillOpacity: 0.3,
              }}
            />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;
