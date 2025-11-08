function AboutPage({ onNavigate }) {
  return (
    <div className="about-page">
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
          <button className="nav-link" onClick={() => onNavigate('alerts')}>
            Alerts
          </button>
          <button className="nav-link active" onClick={() => onNavigate('about')}>
            About
          </button>
        </div>
      </nav>

      <div className="about-content">
        <div className="about-header">
          <h1>About FireWatch</h1>
          <p>Wildfire Proximity Alert System</p>
        </div>

        <div className="about-sections">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              FireWatch is designed to keep you safe by providing real-time wildfire 
              detection and proximity alerts. We pull satellite data from NASA FIRMS 
              and other sources to detect heat spikes and thermal anomalies that indicate 
              active wildfires. We monitor these fires across Canada and notify you 
              immediately when fires are detected near your location.
            </p>
          </section>

          <section className="about-section">
            <h2>How It Works</h2>
            <ul>
              <li>Pulls satellite data from NASA FIRMS and other sources</li>
              <li>Detects heat spikes and thermal anomalies indicating wildfires</li>
              <li>Monitors active wildfires in real-time across Canada</li>
              <li>Detects your location using GPS or manual input</li>
              <li>Calculates distances using the Haversine formula</li>
              <li>Sends Amber Alert-style notifications when fires are nearby</li>
              <li>Automatically notifies fire services</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📍</div>
                <h3>Location Tracking</h3>
                <p>Drag and drop pin to set your location</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🗺️</div>
                <h3>Interactive Map</h3>
                <p>Visualize fires and your alert radius</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🚨</div>
                <h3>Emergency Alerts</h3>
                <p>Loud, prominent notifications</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔥</div>
                <h3>Real-time Data</h3>
                <p>Simulated fire data for Canada</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Safety First</h2>
            <p>
              This system is for demonstration purposes. In a real emergency, 
              always follow instructions from local authorities and emergency services.
            </p>
          </section>
        </div>

        <div className="about-footer">
          <button 
            className="about-button"
            onClick={() => onNavigate('map')}
          >
            Go to Map Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;

