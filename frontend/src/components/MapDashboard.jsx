import { useState, useEffect, useCallback } from 'react';
import MapComponent from './MapComponent';
import ControlPanel from './ControlPanel';
import AmberAlert from './AmberAlert';
import SafetyTips from './SafetyTips';
import { calculateDistance } from '../utils/distance';
import { geocodeLocation } from '../utils/geocoding';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function MapDashboard({ onNavigate }) {
  const [userLocation, setUserLocation] = useState(null);
  const [fires, setFires] = useState([]);
  const [nearbyFires, setNearbyFires] = useState([]);
  const [alertRadius, setAlertRadius] = useState(50);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [showManualInput, setShowManualInput] = useState(false);
  const [simulationMode, setSimulationMode] = useState(true);

  const getLocationErrorMessage = (error) => {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        return 'Location permission denied. Please allow location access or enter your location manually.';
      case error.POSITION_UNAVAILABLE:
        return 'Location information unavailable. Please try again or enter your location manually.';
      case error.TIMEOUT:
        return 'Location request timed out. Please try again or enter your location manually.';
      default:
        return 'Unable to get your location. Please enable location services or enter your location manually.';
    }
  };

  useEffect(() => {
    if ('geolocation' in navigator) {
      setLocationLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            displayName: `Current Location (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`
          });
          setLocationError(null);
          setLocationLoading(false);
          setShowManualInput(false);
        },
        (err) => {
          console.error('Geolocation error:', err);
          const errorMsg = getLocationErrorMessage(err);
          setLocationError(errorMsg);
          setLocationLoading(false);
          setUserLocation({ lat: 56.0, lon: -96.0, displayName: 'Center of Canada' });
          setShowManualInput(true);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        }
      );
    } else {
      setLocationError('Geolocation is not supported by your browser. Please enter your location manually.');
      setUserLocation({ lat: 56.0, lon: -96.0, displayName: 'Center of Canada' });
      setShowManualInput(true);
    }
  }, []);

  const fetchFires = useCallback(async () => {
    try {
      setLoading(true);
      const url = `${API_BASE_URL}/api/fires`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch fire data');
      }
      const data = await response.json();
      setFires(data.fires || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching fires:', err);
      setError(err.message);
      setFires([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFires();
    const refreshInterval = 5000;
    const interval = setInterval(fetchFires, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchFires]);

  const handleToggleSimulation = async (enabled) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/simulation/toggle`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ enabled })
      });
      
      if (response.ok) {
        setSimulationMode(enabled);
        fetchFires();
      }
    } catch (err) {
      console.error('Error toggling simulation:', err);
    }
  };

  useEffect(() => {
    if (!userLocation || fires.length === 0) return;

    const nearby = fires
      .map(fire => ({
        ...fire,
        distance: calculateDistance(
          userLocation.lat,
          userLocation.lon,
          fire.latitude,
          fire.longitude
        )
      }))
      .filter(fire => fire.distance <= alertRadius)
      .sort((a, b) => a.distance - b.distance);

    setNearbyFires(nearby);

    if (nearby.length > 0) {
      const newAlerts = nearby.map(fire => ({
        id: `alert-${fire.id}-${Date.now()}`,
        fire,
        timestamp: new Date()
      }));

      setAlerts(prev => {
        const existingIds = new Set(prev.map(a => a.fire.id));
        return [...prev, ...newAlerts.filter(a => !existingIds.has(a.fire.id))];
      });

      if ('Notification' in window && Notification.permission === 'granted') {
        newAlerts.forEach(alert => {
          new Notification('🔥 Wildfire Alert!', {
            body: `Fire detected ${alert.fire.distance.toFixed(1)} km away`,
            icon: '/fire-icon.png',
            tag: alert.fire.id
          });
        });
      } else if ('Notification' in window && Notification.permission !== 'denied') {
        Notification.requestPermission();
      }
    }
  }, [userLocation, fires, alertRadius]);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const handleUpdateLocation = () => {
    if ('geolocation' in navigator) {
      setLocationLoading(true);
      setLocationError(null);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            displayName: `Current Location (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`
          });
          setLocationError(null);
          setLocationLoading(false);
          setShowManualInput(false);
        },
        (err) => {
          const errorMsg = getLocationErrorMessage(err);
          setLocationError(errorMsg);
          setLocationLoading(false);
          setShowManualInput(true);
          console.error('Geolocation error:', err);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000
        }
      );
    } else {
      setLocationError('Geolocation is not supported. Please enter your location manually.');
      setShowManualInput(true);
    }
  };

  const handleManualLocation = async (locationName) => {
    if (!locationName || locationName.trim() === '') {
      setLocationError('Please enter a city or location name.');
      return false;
    }

    setGeocodingLoading(true);
    setLocationError(null);

    try {
      const result = await geocodeLocation(locationName);
      
      if (result) {
        setUserLocation({ 
          lat: result.lat, 
          lon: result.lon,
          displayName: result.displayName
        });
        setLocationError(null);
        setShowManualInput(false);
        setGeocodingLoading(false);
        return true;
      } else {
        setLocationError(`Location "${locationName}" not found. Please try a different city or location name.`);
        setGeocodingLoading(false);
        return false;
      }
    } catch (error) {
      setLocationError(error.message || 'Failed to geocode location. Please try again.');
      setGeocodingLoading(false);
      return false;
    }
  };

  const handleLocationChange = (newLocation) => {
    setUserLocation(newLocation);
    setLocationError(null);
    setShowManualInput(false);
  };

  const handleDismissAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  if (loading && fires.length === 0) {
    return <div className="loading">Loading wildfire data...</div>;
  }

  if (error && fires.length === 0) {
    return (
      <div className="error">
        <h2>Error Loading Data</h2>
        <p>{error}</p>
        <button onClick={fetchFires} style={{ marginTop: '10px', padding: '10px' }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="map-dashboard">
      <nav className="dashboard-nav">
        <div className="nav-brand" onClick={() => onNavigate('landing')}>
          🔥 FireWatch
        </div>
        <div className="nav-links">
          <button className="nav-link active" onClick={() => onNavigate('map')}>
            Map
          </button>
          <button className="nav-link" onClick={() => onNavigate('forecast')}>
            Forecast
          </button>
          <button className="nav-link" onClick={() => onNavigate('alerts')}>
            Alerts
          </button>
          <button className="nav-link" onClick={() => onNavigate('about')}>
            About
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <MapComponent
          userLocation={userLocation}
          fires={fires}
          nearbyFires={nearbyFires}
          alertRadius={alertRadius}
          onLocationChange={handleLocationChange}
        />
        <ControlPanel
          userLocation={userLocation}
          alertRadius={alertRadius}
          setAlertRadius={setAlertRadius}
          nearbyFiresCount={nearbyFires.length}
          totalFiresCount={fires.length}
          onUpdateLocation={handleUpdateLocation}
          onManualLocation={handleManualLocation}
          locationError={locationError}
          locationLoading={locationLoading}
          geocodingLoading={geocodingLoading}
          showManualInput={showManualInput}
          setShowManualInput={setShowManualInput}
          simulationMode={simulationMode}
          onToggleSimulation={handleToggleSimulation}
        />
        {alerts.map(alert => (
          <AmberAlert
            key={alert.id}
            alert={alert}
            onDismiss={() => handleDismissAlert(alert.id)}
            userLocation={userLocation}
          />
        ))}
        <SafetyTips />
      </div>
    </div>
  );
}

export default MapDashboard;

