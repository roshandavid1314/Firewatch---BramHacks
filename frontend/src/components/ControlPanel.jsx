import { useState } from 'react';

function ControlPanel({
  userLocation,
  alertRadius,
  setAlertRadius,
  nearbyFiresCount,
  totalFiresCount,
  onUpdateLocation,
  onManualLocation,
  locationError,
  locationLoading,
  geocodingLoading,
  showManualInput,
  setShowManualInput,
  simulationMode,
  onToggleSimulation
}) {
  const [locationName, setLocationName] = useState('');

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    const success = await onManualLocation(locationName);
    if (success) {
      setLocationName('');
    }
  };
  return (
    <div className="control-panel">
      <h2>🔥 Wildfire Alert System</h2>
      
      <div className="status-info">
        <p><strong>Total Fires:</strong> {totalFiresCount}</p>
        <p><strong>Nearby Fires:</strong> 
          <span style={{ 
            color: nearbyFiresCount > 0 ? '#ff4444' : '#4CAF50',
            fontWeight: 'bold',
            marginLeft: '5px'
          }}>
            {nearbyFiresCount}
          </span>
        </p>
        {simulationMode && (
          <p style={{ 
            fontSize: '11px', 
            color: '#ff9800', 
            marginTop: '5px',
            fontStyle: 'italic'
          }}>
            🔥 Simulation Mode Active (Canada)
          </p>
        )}
      </div>

      {/* Simulation Toggle */}
      <div style={{
        marginTop: '15px',
        padding: '10px',
        background: simulationMode ? '#fff3cd' : '#f5f5f5',
        borderRadius: '4px',
        border: `1px solid ${simulationMode ? '#ffc107' : '#ddd'}`
      }}>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          cursor: 'pointer',
          fontSize: '13px',
          fontWeight: 'bold'
        }}>
          <input
            type="checkbox"
            checked={simulationMode}
            onChange={(e) => onToggleSimulation(e.target.checked)}
            style={{
              marginRight: '8px',
              cursor: 'pointer',
              width: '18px',
              height: '18px'
            }}
          />
          <span style={{ color: simulationMode ? '#ff9800' : '#666' }}>
            🔥 Simulation Mode (Canada)
          </span>
        </label>
        <div style={{
          fontSize: '11px',
          color: '#666',
          marginTop: '5px',
          paddingLeft: '26px'
        }}>
          {simulationMode 
            ? 'Wildfires in fire-prone areas across Canada (simulated)'
            : 'Real-time NASA FIRMS data (requires API key)'}
        </div>
      </div>

      <label>
        Alert Radius (km):
        <input
          type="number"
          min="1"
          max="500"
          value={alertRadius}
          onChange={(e) => setAlertRadius(parseFloat(e.target.value) || 50)}
        />
      </label>

      {userLocation && (
        <div className="status-info" style={{ marginTop: '10px' }}>
          <p><strong>Your Location:</strong></p>
          <p style={{ fontSize: '11px', wordBreak: 'break-word' }}>
            {userLocation.displayName || `${userLocation.lat.toFixed(4)}, ${userLocation.lon.toFixed(4)}`}
          </p>
        </div>
      )}

      <button 
        onClick={onUpdateLocation}
        disabled={locationLoading}
        style={{ opacity: locationLoading ? 0.6 : 1 }}
      >
        {locationLoading ? '⏳ Getting Location...' : '🔄 Update Location'}
      </button>

      {locationError && (
        <div style={{ 
          marginTop: '10px', 
          padding: '8px', 
          background: '#ffebee', 
          color: '#c62828',
          borderRadius: '4px',
          fontSize: '12px',
          lineHeight: '1.4'
        }}>
          {locationError}
        </div>
      )}

      {showManualInput && (
        <div style={{ 
          marginTop: '15px', 
          padding: '12px', 
          background: '#f5f5f5', 
          borderRadius: '4px',
          border: '1px solid #ddd'
        }}>
          <div style={{ 
            fontSize: '13px', 
            fontWeight: 'bold', 
            marginBottom: '8px',
            color: '#333'
          }}>
            📍 Enter City or Location
          </div>
          <form onSubmit={handleManualSubmit}>
            <label style={{ display: 'block', fontSize: '12px', marginBottom: '8px' }}>
              Location:
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g., San Francisco, CA or New York"
                disabled={geocodingLoading}
                style={{
                  width: '100%',
                  padding: '8px',
                  marginTop: '5px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '13px',
                  opacity: geocodingLoading ? 0.6 : 1
                }}
              />
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="submit"
                disabled={geocodingLoading || !locationName.trim()}
                style={{
                  flex: 1,
                  padding: '8px',
                  background: geocodingLoading || !locationName.trim() ? '#ccc' : '#4CAF50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  cursor: geocodingLoading || !locationName.trim() ? 'not-allowed' : 'pointer',
                  opacity: geocodingLoading || !locationName.trim() ? 0.6 : 1
                }}
              >
                {geocodingLoading ? '⏳ Searching...' : '🔍 Find Location'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowManualInput(false);
                  setLocationName('');
                }}
                disabled={geocodingLoading}
                style={{
                  padding: '8px 12px',
                  background: '#ccc',
                  color: '#333',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  cursor: geocodingLoading ? 'not-allowed' : 'pointer',
                  opacity: geocodingLoading ? 0.6 : 1
                }}
              >
                Cancel
              </button>
            </div>
          </form>
          <div style={{ 
            fontSize: '11px', 
            color: '#666', 
            marginTop: '8px',
            fontStyle: 'italic',
            lineHeight: '1.4'
          }}>
            💡 Examples: "Los Angeles", "New York, NY", "London, UK", "Tokyo, Japan"
          </div>
        </div>
      )}

      {!showManualInput && locationError && (
        <button
          onClick={() => setShowManualInput(true)}
          style={{
            width: '100%',
            marginTop: '10px',
            padding: '8px',
            background: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          📍 Enter Location Manually
        </button>
      )}
    </div>
  );
}

export default ControlPanel;

