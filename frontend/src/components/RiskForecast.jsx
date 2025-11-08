function RiskForecast({ onNavigate }) {
  return (
    <div className="risk-forecast-page">
      <nav className="dashboard-nav">
        <div className="nav-brand" onClick={() => onNavigate('landing')}>
          🔥 FireWatch
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => onNavigate('map')}>
            Map
          </button>
          <button className="nav-link active" onClick={() => onNavigate('forecast')}>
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

      <div className="forecast-content">
        <div className="forecast-header">
          <h1>Wildfire Risk Forecast</h1>
          <p>7-day fire risk prediction for your area</p>
        </div>

        <div className="forecast-cards">
          <div className="forecast-card">
            <div className="forecast-day">Today</div>
            <div className="forecast-risk high">High Risk</div>
            <div className="forecast-details">
              <p>Temperature: 28°C</p>
              <p>Wind Speed: 15 km/h</p>
              <p>Humidity: 35%</p>
            </div>
          </div>

          <div className="forecast-card">
            <div className="forecast-day">Tomorrow</div>
            <div className="forecast-risk medium">Medium Risk</div>
            <div className="forecast-details">
              <p>Temperature: 25°C</p>
              <p>Wind Speed: 12 km/h</p>
              <p>Humidity: 42%</p>
            </div>
          </div>

          <div className="forecast-card">
            <div className="forecast-day">Day 3</div>
            <div className="forecast-risk low">Low Risk</div>
            <div className="forecast-details">
              <p>Temperature: 22°C</p>
              <p>Wind Speed: 8 km/h</p>
              <p>Humidity: 55%</p>
            </div>
          </div>
        </div>

        <div className="forecast-info">
          <h2>Risk Factors</h2>
          <ul>
            <li>High temperatures increase fire risk</li>
            <li>Low humidity makes vegetation more flammable</li>
            <li>Strong winds can spread fires rapidly</li>
            <li>Dry conditions increase ignition probability</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default RiskForecast;

