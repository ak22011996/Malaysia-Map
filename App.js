import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function App() {
  return (
    <MapContainer
      center={[4.2105, 101.9758]}
      zoom={5}                 // safe default zoom
      minZoom={1}              // because you have zoom 1
      maxZoom={11}             // because you have zoom 11
      style={{ height: "100vh", width: "100vw" }}
    >
      <TileLayer
        url="/tiles/{z}/{x}/{y}.png"
        minZoom={1}
        maxZoom={11}
      />
    </MapContainer>
  );
}

export default App;
