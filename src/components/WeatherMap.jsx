import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useWeather } from '../context/WeatherContext';
import 'leaflet/dist/leaflet.css';
import './Map.css';

// Fix default marker icons for Vite/Webpack bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom animated marker icon
const customIcon = new L.DivIcon({
  html: `<div class="map-marker-pin">
    <div class="map-marker-pulse"></div>
    <div class="map-marker-dot"></div>
  </div>`,
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
});

// Component to fly map to new location
function MapUpdater({ lat, lon }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lon], 10, { duration: 1.5 });
  }, [lat, lon, map]);
  return null;
}

export default function WeatherMap() {
  const { location } = useWeather();

  if (!location) return null;

  return (
    <div className="map-section">
      <h3 className="section-title">Location Map</h3>
      <div className="map-container">
        <MapContainer
          center={[location.lat, location.lon]}
          zoom={10}
          className="leaflet-map"
          zoomControl={true}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <MapUpdater lat={location.lat} lon={location.lon} />
          <Marker position={[location.lat, location.lon]} icon={customIcon}>
            <Popup className="map-popup">
              <strong>{location.name}</strong>
              {location.state ? `, ${location.state}` : ''}, {location.country}
              <br />
              <small>
                {location.lat.toFixed(4)}°N, {location.lon.toFixed(4)}°E
              </small>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
