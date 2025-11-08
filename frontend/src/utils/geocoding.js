/**
 * Geocode a city/location name to coordinates using OpenStreetMap Nominatim API
 * @param {string} locationName - City name or location (e.g., "San Francisco, CA" or "New York")
 * @returns {Promise<{lat: number, lon: number, displayName: string} | null>}
 */
export const geocodeLocation = async (locationName) => {
  if (!locationName || locationName.trim() === '') {
    return null;
  }

  try {
    // Use OpenStreetMap Nominatim API (free, no API key required)
    const encodedLocation = encodeURIComponent(locationName.trim());
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodedLocation}&limit=1`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'WildfireAlertSystem/1.0' // Required by Nominatim
      }
    });

    if (!response.ok) {
      throw new Error('Geocoding service unavailable');
    }

    const data = await response.json();

    if (data && data.length > 0) {
      const result = data[0];
      return {
        lat: parseFloat(result.lat),
        lon: parseFloat(result.lon),
        displayName: result.display_name
      };
    }

    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    throw new Error(`Failed to find location: ${error.message}`);
  }
};

