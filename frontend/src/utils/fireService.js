/**
 * Simulate sending an alert to fire services
 * This is a demo/simulation function - it doesn't actually send real messages
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const sendAlertToFireServices = async (fire, userLocation) => {
  try {
    // Send to backend API endpoint
    const response = await fetch(`${API_BASE_URL}/api/fire-services/alert`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fire: {
          id: fire.id,
          name: fire.name,
          latitude: fire.latitude,
          longitude: fire.longitude,
          distance: fire.distance,
          confidence: fire.confidence,
          date: fire.date,
          time: fire.time,
          brightness: fire.brightness,
          frp: fire.frp
        },
        userLocation: userLocation ? {
          lat: userLocation.lat,
          lon: userLocation.lon,
          displayName: userLocation.displayName
        } : null
      })
    });

    if (!response.ok) {
      throw new Error('Failed to send alert to fire services');
    }

    const data = await response.json();
    
    return {
      success: true,
      incidentNumber: data.incidentNumber,
      timestamp: data.timestamp,
      fireServices: data.fireServices,
      response: {
        status: data.status,
        message: data.message,
        estimatedResponseTime: data.estimatedResponseTime,
        dispatchStatus: data.dispatchStatus
      }
    };
  } catch (error) {
    console.error('Error sending alert to fire services:', error);
    throw error;
  }
};

