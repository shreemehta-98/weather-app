---
name: Weather API Integration
description: Instructions and patterns for fetching real-time weather and coordinate data using Open-Meteo's zero-key APIs.
---

# Weather API Integration

This skill provides a standard pattern for fetching geographic coordinates and 7-day weather forecasts without requiring external API keys.

## 🌧️ Core API Endpoints

1. **Geocoding API**: `https://geocoding-api.open-meteo.com/v1/search?name=[CITY_NAME]&count=1&language=en&format=json`
   - Purpose: Convert a city name into Latitude, Longitude, and IANA Timezone.
2. **Forecast API**: `https://api.open-meteo.com/v1/forecast?latitude=[LAT]&longitude=[LON]&current=weather_code,temperature_2m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
   - Purpose: Retrieve high-precision meteorological data for current and upcoming week.

## 🚀 Reusable Patterns

### Fetch Functions (Vanilla JavaScript)

```javascript
/* Geocoding */
export const fetchCoordinates = async (city) => {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const response = await fetch(url);
  const data = await response.json();
  if (!data.results || data.results.length === 0) throw new Error('City not found');
  return data.results[0]; // { latitude, longitude, timezone, name, country }
};

/* Weather Fetch */
export const fetchWeather = async (lat, lon) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
  const response = await fetch(url);
  return await response.json();
};
```

### Timezone Formatting (React Example)

Use the native `Intl.DateTimeFormat` to handle regional formatting reliably:

```javascript
const localTime = new Date().toLocaleString('en-US', { 
  timeZone: location.timezone,
  hour: 'numeric', 
  minute: 'numeric', 
  hour12: true 
});
```
