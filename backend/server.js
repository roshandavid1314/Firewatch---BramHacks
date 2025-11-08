import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import simulation from './simulation.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// NASA FIRMS API endpoints
const NASA_FIRMS_API = 'https://firms.modaps.eosdis.nasa.gov/api/country/csv';
const NASA_FIRMS_MODIS = 'https://firms.modaps.eosdis.nasa.gov/api/country/csv/';
const NASA_FIRMS_VIIRS = 'https://firms.modaps.eosdis.nasa.gov/api/country/csv/';

// Alternative: Use the MODIS/VIIRS JSON endpoints
const getFiresEndpoint = (country = 'USA', days = 1) => {
  // Using MODIS data (1km resolution, updated daily)
  return `https://firms.modaps.eosdis.nasa.gov/api/country/csv/${process.env.NASA_API_KEY || 'DEMO_KEY'}/MODIS_NRT/${country}/${days}`;
};

// Helper function to calculate distance using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Parse CSV to JSON
const parseCSV = (csvText) => {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',');
  const fires = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    if (values.length === headers.length) {
      const fire = {};
      headers.forEach((header, index) => {
        fire[header.trim()] = values[index]?.trim() || '';
      });
      fires.push(fire);
    }
  }
  
  return fires;
};

// Convert CSV fire data to standardized format
const formatFireData = (fire) => {
  return {
    id: fire.country || fire.id || `${fire.latitude}_${fire.longitude}_${fire.acq_date}`,
    name: fire.country || 'Unnamed Fire',
    latitude: parseFloat(fire.latitude) || 0,
    longitude: parseFloat(fire.longitude) || 0,
    confidence: fire.confidence || fire.confidence_level || 'Unknown',
    date: fire.acq_date || fire.date || new Date().toISOString(),
    time: fire.acq_time || fire.time || '00:00',
    brightness: parseFloat(fire.brightness) || 0,
    frp: parseFloat(fire.frp) || 0, // Fire Radiative Power
    satellite: fire.satellite || 'Unknown',
    instrument: fire.instrument || 'Unknown'
  };
};

// Reusable function to fetch fires from NASA API
const fetchFiresFromAPI = async (country = 'USA', days = 1) => {
  try {
    const apiKey = process.env.NASA_API_KEY || 'DEMO_KEY';
    const url = `https://firms.modaps.eosdis.nasa.gov/api/country/csv/${apiKey}/MODIS_NRT/${country}/${days}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      console.warn('NASA API request failed');
      return { fires: [], error: 'API request failed' };
    }
    
    const csvText = await response.text();
    const rawFires = parseCSV(csvText);
    const fires = rawFires.map(formatFireData);
    
    return { fires, error: null };
  } catch (error) {
    console.error('Error fetching fires from API:', error);
    return { fires: [], error: error.message };
  }
};

// GET /api/fires - Fetch wildfire data
// Default to simulation mode since we're not using real NASA data
app.get('/api/fires', async (req, res) => {
  try {
    const { country = 'USA', days = 1, simulate } = req.query;
    
    // Default to simulation mode (unless explicitly disabled)
    // Check if simulation mode is enabled or not explicitly disabled
    const useSimulation = simulate !== 'false' && simulate !== '0';
    
    if (useSimulation) {
      if (!simulation.isRunning) {
        simulation.start();
      }
      const simulatedFires = simulation.getFires();
      return res.json({
        fires: simulatedFires,
        count: simulatedFires.length,
        timestamp: new Date().toISOString(),
        simulated: true,
        status: simulation.getStatus()
      });
    }
    
    // Only use real API if explicitly requested (simulate=false)
    const { fires, error } = await fetchFiresFromAPI(country, days);
    
    if (error && fires.length === 0) {
      return res.json({
        fires: [],
        count: 0,
        message: 'API request failed. Please check your NASA API key.',
        sample: true,
        timestamp: new Date().toISOString()
      });
    }
    
    res.json({
      fires,
      count: fires.length,
      timestamp: new Date().toISOString(),
      simulated: false
    });
  } catch (error) {
    console.error('Error in /api/fires endpoint:', error);
    res.status(500).json({ 
      error: 'Failed to fetch wildfire data',
      message: error.message 
    });
  }
});

// GET /api/fires/nearby - Get fires within radius of user location
app.get('/api/fires/nearby', async (req, res) => {
  try {
    const { lat, lon, radius = 50, country = 'USA', days = 1, simulate } = req.query;
    
    if (!lat || !lon) {
      return res.status(400).json({ 
        error: 'Latitude and longitude are required' 
      });
    }
    
    const userLat = parseFloat(lat);
    const userLon = parseFloat(lon);
    const radiusKm = parseFloat(radius);
    
    let fires = [];
    let isSimulated = false;
    
    // Default to simulation mode (unless explicitly disabled)
    const useSimulation = simulate !== 'false' && simulate !== '0';
    
    if (useSimulation) {
      if (!simulation.isRunning) {
        simulation.start();
      }
      fires = simulation.getFires();
      isSimulated = true;
    } else {
      // Fetch all fires directly from API
      const { fires: apiFires, error } = await fetchFiresFromAPI(country, days);
      
      if (error && apiFires.length === 0) {
        return res.json({
          fires: [],
          count: 0,
          message: 'Failed to fetch fire data',
          userLocation: { lat: userLat, lon: userLon },
          radius: radiusKm,
          timestamp: new Date().toISOString()
        });
      }
      
      fires = apiFires;
    }
    
    // Filter fires within radius
    const nearbyFires = fires
      .map(fire => ({
        ...fire,
        distance: calculateDistance(userLat, userLon, fire.latitude, fire.longitude)
      }))
      .filter(fire => fire.distance <= radiusKm)
      .sort((a, b) => a.distance - b.distance);
    
    res.json({
      fires: nearbyFires,
      count: nearbyFires.length,
      userLocation: { lat: userLat, lon: userLon },
      radius: radiusKm,
      timestamp: new Date().toISOString(),
      simulated: isSimulated
    });
  } catch (error) {
    console.error('Error finding nearby fires:', error);
    res.status(500).json({ 
      error: 'Failed to find nearby fires',
      message: error.message 
    });
  }
});

// GET /api/simulation/status - Get simulation status
app.get('/api/simulation/status', (req, res) => {
  res.json({
    ...simulation.getStatus(),
    timestamp: new Date().toISOString()
  });
});

// POST /api/simulation/toggle - Toggle simulation on/off
app.post('/api/simulation/toggle', (req, res) => {
  const { enabled } = req.body;
  
  if (enabled === true || enabled === 'true') {
    simulation.start();
    res.json({ 
      status: 'started',
      message: 'Simulation started',
      ...simulation.getStatus()
    });
  } else {
    simulation.stop();
    res.json({ 
      status: 'stopped',
      message: 'Simulation stopped',
      ...simulation.getStatus()
    });
  }
});

// POST /api/fire-services/alert - Simulate sending alert to fire services
app.post('/api/fire-services/alert', async (req, res) => {
  try {
    const { fire, userLocation } = req.body;
    
    if (!fire) {
      return res.status(400).json({ 
        error: 'Fire details are required' 
      });
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Generate incident number
    const incidentNumber = `INC-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    
    // Simulate sending to multiple fire services
    const fireServices = [
      'Canadian Interagency Forest Fire Centre (CIFFC)',
      'Provincial Fire Services',
      'Local Emergency Services',
      'Wildfire Monitoring System'
    ];

    // Log the alert (simulating backend logging)
    console.log('🚨 FIRE SERVICE ALERT RECEIVED:', {
      incidentNumber,
      fireId: fire.id,
      location: `${fire.latitude}, ${fire.longitude}`,
      distance: fire.distance ? `${fire.distance.toFixed(1)} km` : 'Unknown',
      reporterLocation: userLocation ? `${userLocation.lat}, ${userLocation.lon}` : 'Unknown',
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      incidentNumber,
      timestamp: new Date().toISOString(),
      fireServices,
      status: 'RECEIVED',
      message: 'Alert has been received and is being processed by fire services.',
      estimatedResponseTime: '15-30 minutes',
      dispatchStatus: 'PENDING_ASSESSMENT',
      fireDetails: {
        id: fire.id,
        name: fire.name || 'Unnamed Fire',
        location: {
          latitude: fire.latitude,
          longitude: fire.longitude
        },
        distance: fire.distance,
        confidence: fire.confidence
      }
    });
  } catch (error) {
    console.error('Error processing fire service alert:', error);
    res.status(500).json({ 
      error: 'Failed to process alert',
      message: error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'Wildfire Proximity Alert System API',
    simulation: simulation.getStatus()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   GET /api/health`);
  console.log(`   GET /api/fires`);
  console.log(`   GET /api/fires/nearby?lat=<lat>&lon=<lon>&radius=<km>`);
  console.log(`   POST /api/fire-services/alert`);
  console.log(`   GET /api/simulation/status`);
  console.log(`   POST /api/simulation/toggle`);
});

