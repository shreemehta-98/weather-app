import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { fetchCoordinates, fetchWeather } from './api/weatherApi';
import { getWeatherCategory } from './utils/weatherUtils';
import WeatherCard from './components/WeatherCard';
import WeatherBackground from './components/WeatherBackground';

import ForecastList from './components/ForecastList';

function App() {
  const [cityInput, setCityInput] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [locationData, setLocationData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('cloudy');

  // Load default city on mount
  useEffect(() => {
    handleSearch('New York');
  }, []);

  const handleSearch = async (query = cityInput) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const loc = await fetchCoordinates(query);
      setLocationData(loc);
      
      const weather = await fetchWeather(loc.latitude, loc.longitude);
      setWeatherData(weather);
      
      const newCategory = getWeatherCategory(
        weather.current.weather_code,
        weather.current.is_day
      );
      setCategory(newCategory);
      setCityInput('');
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data. Please try another city.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="weather-container">
      <WeatherBackground category={category} />
      
      <div className="search-box">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for a city..."
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        <button 
          className="search-button" 
          onClick={() => handleSearch()}
          disabled={loading}
        >
          <Search size={20} />
        </button>
      </div>

      {loading && (
        <div className="loader">
          <div className="spinner"></div>
        </div>
      )}

      {error && !loading && (
        <div className="error-message">
          {error}
        </div>
      )}

      {!loading && !error && weatherData && locationData && (
        <div className="dashboard-layout">
          <WeatherCard 
            weather={weatherData} 
            location={locationData} 
            category={category} 
          />
          <ForecastList daily={weatherData.daily} />
        </div>
      )}
    </div>
  );
}

export default App;
