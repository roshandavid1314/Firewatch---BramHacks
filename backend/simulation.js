// Simulation mode for generating fake fires around Canada
// Fires will randomly appear and disappear

const CANADA_BOUNDS = {
  minLat: 41.7,
  maxLat: 83.1,
  minLon: -141.0,
  maxLon: -52.6
};

// Wildfire-prone areas in Canada (boreal forests, interior regions, not major cities)
// Based on historical fire data and common wildfire regions
const WILDFIRE_PRONE_AREAS = [
  // British Columbia - Interior regions (high fire activity)
  { name: 'Interior BC - Cariboo Region', lat: 52.5, lon: -122.0, region: 'BC Interior' },
  { name: 'Interior BC - Okanagan Region', lat: 50.0, lon: -119.5, region: 'BC Interior' },
  { name: 'BC - Prince George Area Forests', lat: 54.0, lon: -123.0, region: 'BC Northern' },
  { name: 'BC - Kamloops Area Forests', lat: 50.7, lon: -120.3, region: 'BC Interior' },
  { name: 'BC - Williams Lake Area', lat: 52.1, lon: -122.1, region: 'BC Interior' },
  { name: 'BC - Peace River Region', lat: 56.2, lon: -120.8, region: 'BC Northern' },
  
  // Alberta - Northern forested regions
  { name: 'AB - Fort McMurray Area', lat: 56.7, lon: -111.4, region: 'AB Northern' },
  { name: 'AB - Slave Lake Area', lat: 55.3, lon: -114.8, region: 'AB Northern' },
  { name: 'AB - Grande Prairie Region', lat: 55.2, lon: -118.8, region: 'AB Northern' },
  { name: 'AB - Peace River Area', lat: 56.2, lon: -117.3, region: 'AB Northern' },
  { name: 'AB - Athabasca Region', lat: 54.7, lon: -113.3, region: 'AB Central' },
  
  // Saskatchewan - Northern boreal forest
  { name: 'SK - Northern Boreal Forest', lat: 55.0, lon: -105.0, region: 'SK Northern' },
  { name: 'SK - La Ronge Area', lat: 55.1, lon: -105.3, region: 'SK Northern' },
  { name: 'SK - Meadow Lake Area', lat: 54.1, lon: -108.4, region: 'SK Northern' },
  
  // Manitoba - Northern regions
  { name: 'MB - Northern Boreal Forest', lat: 54.5, lon: -98.0, region: 'MB Northern' },
  { name: 'MB - Thompson Area', lat: 55.7, lon: -97.9, region: 'MB Northern' },
  
  // Ontario - Northern boreal forest
  { name: 'ON - Thunder Bay Area Forests', lat: 48.5, lon: -89.5, region: 'ON Northern' },
  { name: 'ON - Timmins Area', lat: 48.5, lon: -81.3, region: 'ON Northern' },
  { name: 'ON - Sudbury Area Forests', lat: 46.5, lon: -81.0, region: 'ON Northern' },
  { name: 'ON - Kenora Area', lat: 49.8, lon: -94.5, region: 'ON Northwestern' },
  { name: 'ON - Red Lake Area', lat: 51.0, lon: -93.8, region: 'ON Northwestern' },
  
  // Quebec - Northern boreal forest
  { name: 'QC - Abitibi-Témiscamingue', lat: 48.2, lon: -79.0, region: 'QC Northwestern' },
  { name: 'QC - Saguenay-Lac-Saint-Jean', lat: 48.4, lon: -71.1, region: 'QC Northern' },
  { name: 'QC - Côte-Nord', lat: 50.2, lon: -66.4, region: 'QC Northern' },
  { name: 'QC - Northern Boreal', lat: 52.0, lon: -75.0, region: 'QC Northern' },
  
  // Northwest Territories
  { name: 'NT - Yellowknife Area', lat: 62.5, lon: -114.4, region: 'NT' },
  { name: 'NT - Hay River Area', lat: 60.8, lon: -115.8, region: 'NT' },
  { name: 'NT - Fort Smith Area', lat: 60.0, lon: -111.9, region: 'NT' },
  
  // Yukon
  { name: 'YT - Whitehorse Area', lat: 60.7, lon: -135.1, region: 'YT' },
  { name: 'YT - Dawson City Area', lat: 64.1, lon: -139.4, region: 'YT' },
  { name: 'YT - Watson Lake Area', lat: 60.1, lon: -128.8, region: 'YT' }
];

// Generate random fires in wildfire-prone areas only
function generateRandomFire() {
  // Always use wildfire-prone areas (100% of the time)
  const location = WILDFIRE_PRONE_AREAS[Math.floor(Math.random() * WILDFIRE_PRONE_AREAS.length)];
  
  // Add randomness within a 50km radius of the location (realistic fire spread area)
  const radiusKm = 25; // 25km radius for fire location variation
  const latOffset = (Math.random() - 0.5) * (radiusKm / 111); // ~111km per degree latitude
  const lonOffset = (Math.random() - 0.5) * (radiusKm / (111 * Math.cos(location.lat * Math.PI / 180)));
  
  const lat = location.lat + latOffset;
  const lon = location.lon + lonOffset;
  
  // Generate realistic fire name
  const fireNames = [
    `${location.region} Wildfire`,
    `Forest Fire - ${location.region}`,
    `${location.name} Area Fire`,
    `Boreal Forest Fire - ${location.region}`
  ];
  const name = fireNames[Math.floor(Math.random() * fireNames.length)];
  
  const confidenceLevels = ['low', 'nominal', 'high'];
  const confidence = confidenceLevels[Math.floor(Math.random() * confidenceLevels.length)];
  
  const now = new Date();
  const hoursAgo = Math.floor(Math.random() * 24);
  const minutesAgo = Math.floor(Math.random() * 60);
  const date = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000 - minutesAgo * 60 * 1000);
  
  return {
    id: `sim-fire-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: name,
    latitude: parseFloat(lat.toFixed(6)),
    longitude: parseFloat(lon.toFixed(6)),
    confidence: confidence,
    date: date.toISOString().split('T')[0],
    time: `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`,
    brightness: Math.floor(300 + Math.random() * 200),
    frp: Math.floor(10 + Math.random() * 50),
    satellite: 'SIMULATION',
    instrument: 'SIM',
    isSimulated: true
  };
}

class FireSimulation {
  constructor() {
    this.fires = new Map();
    this.isRunning = false;
    this.intervalId = null;
    this.updateInterval = 5000; // Update every 5 seconds
    this.maxFires = 15; // Maximum number of fires at once
    this.minFires = 5; // Minimum number of fires
    this.fireLifetime = 30000; // Fire lasts 30 seconds on average
    this.spawnChance = 0.3; // 30% chance to spawn new fire each update
    this.removeChance = 0.2; // 20% chance to remove a fire each update
  }

  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    
    // Initialize with some fires
    const initialFires = Math.floor(this.minFires + Math.random() * (this.maxFires - this.minFires));
    for (let i = 0; i < initialFires; i++) {
      this.addFire();
    }
    
    // Start update loop
    this.intervalId = setInterval(() => {
      this.update();
    }, this.updateInterval);
    
    console.log('🔥 Fire simulation started');
  }

  stop() {
    if (!this.isRunning) return;
    
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.fires.clear();
    console.log('🔥 Fire simulation stopped');
  }

  addFire() {
    if (this.fires.size >= this.maxFires) return;
    
    const fire = generateRandomFire();
    fire.createdAt = Date.now();
    this.fires.set(fire.id, fire);
  }

  removeFire(fireId) {
    this.fires.delete(fireId);
  }

  update() {
    // Randomly add new fires
    if (this.fires.size < this.maxFires && Math.random() < this.spawnChance) {
      this.addFire();
    }
    
    // Randomly remove old fires or fires that have been around too long
    const firesToRemove = [];
    for (const [id, fire] of this.fires.entries()) {
      const age = Date.now() - fire.createdAt;
      // Remove if fire is too old or random chance
      if (age > this.fireLifetime || Math.random() < this.removeChance) {
        firesToRemove.push(id);
      }
    }
    
    // Remove fires, but keep at least minFires
    if (this.fires.size - firesToRemove.length >= this.minFires) {
      firesToRemove.forEach(id => this.removeFire(id));
    } else {
      // Only remove enough to keep minFires
      const toRemove = this.fires.size - this.minFires;
      for (let i = 0; i < toRemove && i < firesToRemove.length; i++) {
        this.removeFire(firesToRemove[i]);
      }
    }
    
    // Ensure we have at least minFires
    while (this.fires.size < this.minFires) {
      this.addFire();
    }
  }

  getFires() {
    return Array.from(this.fires.values());
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      fireCount: this.fires.size,
      maxFires: this.maxFires,
      minFires: this.minFires
    };
  }
}

// Singleton instance
const simulation = new FireSimulation();

export default simulation;

