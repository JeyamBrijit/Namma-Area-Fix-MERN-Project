import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
const markerFor = (status) =>
  L.divIcon({
    className: `naf-marker ${status === "Resolved" ? "marker-resolved" : status === "In Progress" ? "marker-progress" : "marker-pending"}`,
    html: "<span></span>",
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
function ClickHandler({ onPick }) {
  useMapEvents({
    click(e) {
      onPick?.({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}
export default function MapView({
  items = [],
  value,
  onPick,
  selectable = false,
  zoom = 12,
}) {
  const center = value || { lat: 13.0827, lng: 80.2707 };
  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={zoom}
      scrollWheelZoom={false}
      className="map-view"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onPick={onPick} />
      {items.map((item) => (
        <Marker
          key={item._id || item.complaintId}
          position={[item.coordinates.lat, item.coordinates.lng]}
          icon={markerFor(item.status)}
        >
          <Popup>
            <strong>{item.title}</strong>
            <br />
            {item.category}
            <br />
            <span
              className={`status status-${item.status?.toLowerCase().replace(" ", "-")}`}
            >
              {item.status}
            </span>
            <br />
            {item.locationName}
          </Popup>
        </Marker>
      ))}
      {value && (
        <Marker position={[value.lat, value.lng]} icon={markerFor("Pending")}>
          <Popup>Selected location</Popup>
        </Marker>
      )}
    </MapContainer>
  );
}
