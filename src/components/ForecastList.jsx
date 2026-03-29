import React from 'react';
import { motion } from 'framer-motion';
import { 
  CloudRain, 
  Sun, 
  Cloud, 
  CloudSnow, 
  CloudLightning,
  Moon
} from 'lucide-react';
import { getWeatherCategory } from '../utils/weatherUtils';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const ForecastList = ({ daily }) => {
  if (!daily || !daily.time) return null;

  const getWeatherIcon = (cat) => {
    const size = 32;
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

  const formatDay = (dateString, index) => {
    if (index === 0) return 'Today';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <motion.div 
      className="forecast-panel"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, type: 'spring' }}
    >
      <h3 className="forecast-title">7-Day Forecast</h3>
      <motion.div 
        className="forecast-list"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {daily.time.slice(0, 7).map((time, index) => {
          const weatherCode = daily.weather_code[index];
          const cat = getWeatherCategory(weatherCode, 1); // assume day for forecast icon
          const maxTemp = Math.round(daily.temperature_2m_max[index]);
          const minTemp = Math.round(daily.temperature_2m_min[index]);

          return (
            <motion.div key={time} className="forecast-item" variants={itemVariants}>
              <span className="forecast-day">{formatDay(time, index)}</span>
              <div className="forecast-icon">
                {getWeatherIcon(cat)}
              </div>
              <div className="forecast-temps">
                <span className="max-temp">{maxTemp}°</span>
                <span className="min-temp">{minTemp}°</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default ForecastList;
