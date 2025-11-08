# 🔥 Wildfire Proximity Alert System

A real-time web application that monitors active wildfires, detects your location, calculates distances, and alerts you if any fires are within a specified radius.

## Features

- 🔴 **Live Wildfire Data**: Fetches real-time wildfire data from NASA FIRMS API
- 📍 **Geolocation Detection**: Automatically detects your current location using browser geolocation
- 📏 **Distance Calculation**: Uses Haversine formula to calculate precise distances
- 🚨 **Proximity Alerts**: Alerts you when fires are within your configured radius (default: 50km)
- 🗺️ **Interactive Map**: Visualizes fires, your location, and alert radius using Leaflet.js
- 🔔 **Browser Notifications**: Desktop notifications for nearby fires
- 🛡️ **Safety Tips**: Built-in safety information sidebar

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Map Library**: Leaflet.js
- **Data Source**: NASA FIRMS API

## Project Structure

```
RAAS 2.0/
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── MapComponent.jsx
│   │   │   ├── ControlPanel.jsx
│   │   │   ├── AlertNotification.jsx
│   │   │   └── SafetyTips.jsx
│   │   ├── utils/
│   │   │   └── distance.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/           # Express API server
│   ├── server.js
│   └── package.json
├── .env.example       # Environment variables template
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A modern web browser with geolocation support

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

#### Backend (.env)

Create a `.env` file in the `backend/` directory:

```env
# NASA FIRMS API Key (optional, but recommended)
# Get your free API key at: https://firms.modaps.eosdis.nasa.gov/api/
NASA_API_KEY=DEMO_KEY

# Server Port
PORT=3001

# CORS Origins
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

**Note**: You can get a free NASA FIRMS API key at [https://firms.modaps.eosdis.nasa.gov/api/](https://firms.modaps.eosdis.nasa.gov/api/). The system will work with `DEMO_KEY` but may have rate limits.

#### Frontend (.env)

Create a `.env` file in the `frontend/` directory (optional):

```env
VITE_API_URL=http://localhost:3001
```

### 3. Run the Application

#### Terminal 1 - Backend Server

```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:3001`

#### Terminal 2 - Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Open in Browser

Navigate to `http://localhost:5173` in your web browser.

**Important**: Allow location access when prompted by your browser to enable geolocation features.

## API Endpoints

### Backend API

- `GET /api/health` - Health check endpoint
- `GET /api/fires` - Get all active wildfires
  - Query params: `country` (default: 'USA'), `days` (default: 1)
- `GET /api/fires/nearby` - Get fires within radius
  - Query params: `lat`, `lon`, `radius` (km, default: 50)

## Usage

1. **Allow Location Access**: When you first open the app, your browser will ask for location permission. Click "Allow" to enable geolocation.

2. **View the Map**: The map will show:
   - 🔴 Red markers for active wildfires
   - 🟢 Green marker for your current location
   - 🔵 Red circle showing your alert radius

3. **Configure Alert Radius**: Use the control panel on the left to adjust the alert radius (default: 50km).

4. **Receive Alerts**: If any fire is detected within your alert radius, you'll see:
   - A popup notification in the top-right corner
   - A browser notification (if permission granted)
   - The fire will be highlighted on the map

5. **Update Location**: Click "Update Location" to refresh your current position.

## NASA FIRMS API

The application uses NASA's Fire Information for Resource Management System (FIRMS) API to fetch real-time wildfire data.

### Getting an API Key

1. Visit [https://firms.modaps.eosdis.nasa.gov/api/](https://firms.modaps.eosdis.nasa.gov/api/)
2. Register for a free account
3. Generate an API key
4. Add it to your `backend/.env` file

### Data Sources

- **MODIS**: 1km resolution, updated daily
- **VIIRS**: 375m resolution, updated multiple times per day

## Distance Calculation

The application uses the **Haversine formula** to calculate the great-circle distance between two points on Earth:

```
a = sin²(Δφ/2) + cos(φ1) × cos(φ2) × sin²(Δλ/2)
c = 2 × atan2(√a, √(1−a))
d = R × c
```

Where:
- φ is latitude
- λ is longitude
- R is Earth's radius (6371 km)
- d is the distance

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

**Note**: Browser notifications require HTTPS in production (localhost is exempt).

## Production Deployment

### Build for Production

```bash
# Build frontend
cd frontend
npm run build

# The built files will be in frontend/dist/
```

### Environment Variables for Production

Make sure to set:
- `NASA_API_KEY` with your actual API key
- `CORS_ORIGINS` with your production domain
- `VITE_API_URL` with your production API URL

## Stretch Goals (Future Enhancements)

- [ ] Air quality index overlay
- [ ] Wind direction arrows
- [ ] Email/SMS notifications via Twilio
- [ ] Historical fire data visualization
- [ ] Fire spread prediction
- [ ] Multi-user tracking
- [ ] Custom alert zones

## Troubleshooting

### Location Not Working

- Ensure location services are enabled in your browser
- Check browser permissions for the site
- Try clicking "Update Location" button

### No Fire Data

- Check your NASA API key in `backend/.env`
- Verify backend server is running
- Check browser console for errors
- The API may have rate limits with DEMO_KEY

### Map Not Loading

- Check internet connection (Leaflet requires online access)
- Verify Leaflet CSS is loading
- Check browser console for errors

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review NASA FIRMS API documentation
3. Check browser console for errors

## Acknowledgments

- NASA FIRMS for providing wildfire data
- Leaflet.js for the mapping library
- OpenStreetMap for map tiles

---

**Stay Safe!** 🔥🛡️

