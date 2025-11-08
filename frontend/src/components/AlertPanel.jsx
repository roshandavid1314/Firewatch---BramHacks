function AlertPanel({ onNavigate }) {
  return (
    <div className="alert-panel-page">
      <nav className="dashboard-nav">
        <div className="nav-brand" onClick={() => onNavigate('landing')}>
          🔥 FireWatch
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => onNavigate('map')}>
            Map
          </button>
          <button className="nav-link" onClick={() => onNavigate('forecast')}>
            Forecast
          </button>
          <button className="nav-link active" onClick={() => onNavigate('alerts')}>
            Alerts
          </button>
          <button className="nav-link" onClick={() => onNavigate('about')}>
            About
          </button>
        </div>
      </nav>

      <div className="alert-panel-content">
        <div className="alert-panel-header">
          <h1>Active Alerts</h1>
          <p>Current wildfire alerts in your area</p>
        </div>

        <div className="alert-list">
          <div className="alert-item">
            <div className="alert-item-icon">🚨</div>
            <div className="alert-item-content">
              <h3>Wildfire Alert - High Priority</h3>
              <p>Fire detected 15.2 km from your location</p>
              <span className="alert-time">2 minutes ago</span>
            </div>
          </div>

          <div className="alert-item">
            <div className="alert-item-icon">⚠️</div>
            <div className="alert-item-content">
              <h3>Fire Risk Warning</h3>
              <p>High fire risk conditions in your area</p>
              <span className="alert-time">1 hour ago</span>
            </div>
          </div>
        </div>

        <div className="alert-settings">
          <h2>Alert Settings</h2>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Browser Notifications
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Sound Alerts
            </label>
          </div>
          <div className="setting-item">
            <label>
              Alert Radius: <input type="number" defaultValue={50} min={1} max={500} /> km
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AlertPanel;

