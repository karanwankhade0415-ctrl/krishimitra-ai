"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";

export interface MapMarkerPoint {
  id: string;
  label: string;
  subtitle?: string;
  lat: number;
  lon: number;
}

interface FarmMapProps {
  center: [number, number];
  zoom?: number;
  markers?: MapMarkerPoint[];
  heightClass?: string;
}

export default function FarmMap({
  center,
  zoom = 10,
  markers = [],
  heightClass = "h-72",
}: FarmMapProps) {
  return (
    <div className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-border/80`}>
      <MapContainer
        key={`${center[0]}-${center[1]}-${markers.length}`}
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.length > 0 ? (
          markers.map((m) => (
            <Marker key={m.id} position={[m.lat, m.lon]}>
              <Popup>
                <div className="text-xs">
                  <p className="font-bold">{m.label}</p>
                  {m.subtitle ? <p>{m.subtitle}</p> : null}
                </div>
              </Popup>
            </Marker>
          ))
        ) : (
          <Marker position={center}>
            <Popup>Selected Location</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
