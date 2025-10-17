import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";

// --- Các kiểu dữ liệu ---
interface MarkerData {
  position: [number, number];
  label: string;
  type?: "vehicle" | "stop" | "pickup";
}

interface MapComponentProps {
  center: [number, number];
  zoom?: number;
  markers?: MarkerData[];
  polyline?: [number, number][];
  className?: string;
}

// --- Cập nhật view map khi center thay đổi ---
function ChangeView({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

// --- Icon tuỳ chỉnh ---
// Icon xe buýt
const vehicleIcon = L.icon({
  iconUrl: "https://img.icons8.com/fluency/48/bus.png", // icon xe buýt
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const pickupIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [28, 28],
  iconAnchor: [14, 28],
});

const stopIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/252/252025.png",
  iconSize: [28, 28],
  iconAnchor: [14, 28],
});

export function MapComponent({
  center,
  zoom = 15,
  markers = [],
  polyline,
  className = "w-full h-96 rounded-lg overflow-hidden shadow-md",
}: MapComponentProps) {
  const defaultMarkers: MarkerData[] = [
    { position: [10.801, 106.653], label: "Xe buýt A", type: "vehicle" },
    { position: [10.802, 106.654], label: "Điểm đón học sinh", type: "pickup" },
    { position: [10.804, 106.656], label: "Điểm dừng 1", type: "stop" },
    { position: [10.806, 106.658], label: "Điểm dừng 2", type: "stop" },
  ];

  const defaultPolyline: [number, number][] = defaultMarkers.map(
    (m) => m.position
  );

  if (markers.length === 0) markers = defaultMarkers;
  if (!polyline || polyline.length < 2) polyline = defaultPolyline;

  return (
    <div className={className}>
      <MapContainer
        center={center}
        zoom={zoom}
        className="w-full h-full"
        scrollWheelZoom={true}
      >
        <ChangeView center={center} zoom={zoom} />

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        />

        <Polyline
          positions={polyline}
          color="#007bff"
          weight={4}
          opacity={0.7}
        />

        {markers.map((m, idx) => (
          <Marker
            key={idx}
            position={m.position}
            icon={
              m.type === "vehicle"
                ? vehicleIcon
                : m.type === "pickup"
                ? pickupIcon
                : stopIcon
            }
          >
            <Popup>
              <div className="text-sm font-medium">{m.label}</div>
              {m.type === "vehicle" && (
                <p className="text-xs">Xe buýt đang di chuyển</p>
              )}
              {m.type === "pickup" && (
                <p className="text-xs">Điểm đón học sinh</p>
              )}
              {m.type === "stop" && <p className="text-xs">Điểm dừng nghỉ</p>}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
