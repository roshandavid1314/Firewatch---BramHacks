import { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import MapDashboard from './components/MapDashboard';
import RiskForecast from './components/RiskForecast';
import AlertPanel from './components/AlertPanel';
import AboutPage from './components/AboutPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  if (isMobile) {
    // For now, just show map on mobile
    return <MapDashboard onNavigate={handleNavigate} />;
  }

  return (
    <div className="min-h-screen">
      {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {currentPage === 'map' && <MapDashboard onNavigate={handleNavigate} />}
      {currentPage === 'forecast' && <RiskForecast onNavigate={handleNavigate} />}
      {currentPage === 'alerts' && <AlertPanel onNavigate={handleNavigate} />}
      {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
    </div>
  );
}

export default App;
