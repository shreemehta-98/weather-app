import React, { useState, useEffect } from 'react';
import { 
  CloudRain, 
  Sun, 
  Cloud, 
  CloudSnow, 
  CloudLightning,
  Moon,
  Wind,
  Droplets,
  Thermometer,
  Clock
} from 'lucide-react';
import { getWeatherDescription } from '../utils/weatherUtils';

import { motion } from 'framer-motion';

const WeatherCard = ({ weather, location, category }) => {
  const [localTime, setLocalTime] = useState('');
  
  useEffect(() => {
    // Update local time every minute
    const updateTime = () => {
      if (location?.timezone) {
        try {
          const timeString = new Date().toLocaleString('en-US', { 
            timeZone: location.timezone,
            hour: 'numeric', 
            minute: 'numeric', 
            hour12: true 
          });
          const dateString = new Date().toLocaleString('en-US', { 
            timeZone: location.timezone,
            weekday: 'long', 
            month: 'short', 
            day: 'numeric' 
          });
          setLocalTime(`${timeString} · ${dateString}`);
        } catch (e) {
          console.error('Timezone parsing error', e);
          setLocalTime('');
        }
      }
    };
    
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, [location]);

  const getWeatherIcon = (cat, isDay) => {
    const size = 64;
    switch(cat) {
      case 'sunny': return <Sun size={size} color="#FFD166" />;
      case 'clear-night': return <Moon size={size} color="#F8F9FA" />;
      case 'cloudy': return <Cloud size={size} color="#E9ECEF" />;
      case 'rain': return <CloudRain size={size} color="#A8DADC" />;
      case 'snow': return <CloudSnow size={size} color="#F1FAEE" />;
      case 'storm': return <CloudLightning size={size} color="#FFB703" />;
      default: return <Sun size={size} color="#FFD166" />;
    }
  };

  if (!weather || !location) return null;

  const current = weather.current;
  const isDay = current.is_day === 1;

  return (
    <motion.div 
      className="weather-card"
      initial={{ opacity: 0, x: -20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.6, type: 'spring' }}
    >
      <div className="city-header">
        <h2 className="city-name">{location.name}, {location.country}</h2>
        <div className="local-time">
          <Clock size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
          {localTime}
        </div>
      </div>

      <div className="weather-main">
        {getWeatherIcon(category, isDay)}
        <div className="temperature">
          {Math.round(current.temperature_2m)}
          <span className="temp-unit">°C</span>
        </div>
        <div className="weather-desc">
          {getWeatherDescription(current.weather_code)}
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <div className="detail-icon"><Thermometer size={20} /></div>
          <div className="detail-info">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">{Math.round(current.apparent_temperature)}°C</span>
          </div>
        </div>
        <div className="detail-item">
          <div className="detail-icon"><Wind size={20} /></div>
          <div className="detail-info">
            <span className="detail-label">Wind</span>
            <span className="detail-value">{current.wind_speed_10m} km/h</span>
          </div>
        </div>
        <div className="detail-item" style={{ gridColumn: 'span 2', justifyContent: 'center' }}>
          <div className="detail-icon"><Droplets size={20} /></div>
          <div className="detail-info">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{current.relative_humidity_2m}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;
