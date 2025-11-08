import { useEffect } from 'react';

function LandingPage({ onNavigate }) {
  useEffect(() => {
    // Request notification permission on landing
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  return (
    <div className="landing-page">
      <div className="landing-hero">
        <div className="landing-content">
          <div className="landing-badge">🔥 Wildfire Proximity Alert System</div>
          <h1 className="landing-title">
            Stay Safe from<br />
            <span className="landing-title-accent">Wildfires</span>
          </h1>
          <p className="landing-description">
            Real-time wildfire detection and proximity alerts. Get instant notifications 
            when fires are detected near your location across Canada.
          </p>
          <div className="landing-features">
            <div className="feature-item">
              <div className="feature-icon">📍</div>
              <div className="feature-text">
                <strong>Location-Based Alerts</strong>
                <span>Get notified when fires are within your radius</span>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🗺️</div>
              <div className="feature-text">
                <strong>Interactive Map</strong>
                <span>Visualize active fires and your location</span>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🚨</div>
              <div className="feature-text">
                <strong>Emergency Alerts</strong>
                <span>Amber Alert-style notifications with sound</span>
              </div>
            </div>
          </div>
          <div className="landing-actions">
            <button 
              className="landing-button primary"
              onClick={() => onNavigate('map')}
            >
              View Map Dashboard
            </button>
            <button 
              className="landing-button secondary"
              onClick={() => onNavigate('about')}
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="landing-visual">
          <div className="landing-map-preview">
            <div className="map-preview-fire">🔥</div>
            <div className="map-preview-location">📍</div>
            <div className="map-preview-radius"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;

