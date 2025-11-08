import { useEffect, useRef, useState, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { calculateDistance } from '../utils/distance';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom fire icon
const fireIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjRkY0NDQ0Ii8+Cjwvc3ZnPgo=',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Custom draggable user location icon (larger and more visible)
const userIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTQiIGZpbGw9IiM0Q0FGNTAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIvPgo8Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSI4IiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4=',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

// Component to handle map view updates
function MapUpdater({ center, zoom, maxBounds }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      // Ensure center is within Canada bounds
      const [sw, ne] = maxBounds;
      const boundedLat = Math.max(sw[0], Math.min(ne[0], center[0]));
      const boundedLon = Math.max(sw[1], Math.min(ne[1], center[1]));
      map.setView([boundedLat, boundedLon], zoom || map.getZoom());
    }
  }, [center, zoom, map, maxBounds]);
  
  return null;
}

function MapComponent({ userLocation, fires, nearbyFires, alertRadius, onLocationChange }) {
  const mapRef = useRef(null);
  const isDraggingRef = useRef(false);
  const [markerPosition, setMarkerPosition] = useState(null);

  // Canada bounds
  const CANADA_BOUNDS = [
    [41.7, -141.0],  // Southwest corner
    [83.1, -52.6]    // Northeast corner
  ];

  // Center of Canada (approximately)
  const CANADA_CENTER = [56.0, -96.0];
  
  // Default center to Canada center if no user location
  const defaultCenter = CANADA_CENTER;
  const center = userLocation 
    ? [userLocation.lat, userLocation.lon] 
    : defaultCenter;

  // Update marker position when userLocation changes (but not if we're dragging)
  useEffect(() => {
    if (!isDraggingRef.current && userLocation) {
      setMarkerPosition([userLocation.lat, userLocation.lon]);
    }
  }, [userLocation]);

  // Initialize marker position
  useEffect(() => {
    if (userLocation && !markerPosition) {
      setMarkerPosition([userLocation.lat, userLocation.lon]);
    }
  }, [userLocation, markerPosition]);

  // Handle marker drag start
  const handleDragStart = useCallback(() => {
    isDraggingRef.current = true;
  }, []);

  // Handle marker drag end
  const handleDragEnd = useCallback((e) => {
    isDraggingRef.current = false;
    const marker = e.target;
    const position = marker.getLatLng();
    const newLocation = {
      lat: position.lat,
      lon: position.lng,
      displayName: `Dropped Location (${position.lat.toFixed(4)}, ${position.lng.toFixed(4)})`
    };
    
    // Update local state for immediate visual feedback
    setMarkerPosition([position.lat, position.lng]);
    
    // Notify parent component
    if (onLocationChange) {
      onLocationChange(newLocation);
    }
  }, [onLocationChange]);

  return (
    <MapContainer
      ref={mapRef}
      center={center}
      zoom={userLocation ? 5 : 4}
      minZoom={3}
      maxZoom={10}
      maxBounds={CANADA_BOUNDS}
      maxBoundsViscosity={1.0}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <MapUpdater center={center} zoom={userLocation ? 5 : 4} maxBounds={CANADA_BOUNDS} />
      
      {/* User location marker - draggable */}
      {userLocation && (
        <>
          <Marker
            position={markerPosition || [userLocation.lat, userLocation.lon]}
            icon={userIcon}
            draggable={true}
            eventHandlers={{
              dragstart: handleDragStart,
              dragend: handleDragEnd
            }}
          >
            <Popup>
              <strong>📍 Your Location</strong>
              <br />
              <em>Drag this pin to set your location</em>
              <br />
              <br />
              Lat: {(markerPosition ? markerPosition[0] : userLocation.lat).toFixed(4)}
              <br />
              Lon: {(markerPosition ? markerPosition[1] : userLocation.lon).toFixed(4)}
            </Popup>
          </Marker>
          
          {/* Alert radius circle */}
          <Circle
            center={markerPosition || [userLocation.lat, userLocation.lon]}
            radius={alertRadius * 1000} // Convert km to meters
            pathOptions={{
              color: '#ff4444',
              fillColor: '#ff4444',
              fillOpacity: 0.1,
              weight: 2,
              dashArray: '10, 5'
            }}
          />
        </>
      )}
      
      {/* Fire markers */}
      {fires.map((fire) => {
        const isNearby = nearbyFires.some(nf => nf.id === fire.id);
        const distance = fire.distance || (userLocation 
          ? calculateDistance(userLocation.lat, userLocation.lon, fire.latitude, fire.longitude)
          : null);
        return (
          <Marker
            key={fire.id}
            position={[fire.latitude, fire.longitude]}
            icon={fireIcon}
          >
            <Popup>
              <div>
                <strong>🔥 Wildfire Detected</strong>
                <br />
                <strong>Distance:</strong> {distance 
                  ? `${distance.toFixed(1)} km`
                  : 'N/A'}
                <br />
                <strong>Confidence:</strong> {fire.confidence}
                <br />
                <strong>Date:</strong> {fire.date}
                <br />
                <strong>Time:</strong> {fire.time}
                {fire.brightness && (
                  <>
                    <br />
                    <strong>Brightness:</strong> {fire.brightness.toFixed(1)}
                  </>
                )}
                {isNearby && (
                  <>
                    <br />
                    <span style={{ color: '#ff4444', fontWeight: 'bold' }}>
                      ⚠️ WITHIN ALERT RADIUS
                    </span>
                  </>
                )}
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

export default MapComponent;

