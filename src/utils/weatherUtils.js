export const getWeatherCategory = (weatherCode, isDay = 1) => {
  if (weatherCode === 0) return isDay ? 'sunny' : 'clear-night';
  if (weatherCode >= 1 && weatherCode <= 3) return 'cloudy';
  if (weatherCode >= 45 && weatherCode <= 48) return 'cloudy'; // fog
  if (
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82)
  ) {
    return 'rain';
  }
  if (
    (weatherCode >= 71 && weatherCode <= 77) ||
    (weatherCode >= 85 && weatherCode <= 86)
  ) {
    return 'snow';
  }
  if (weatherCode >= 95 && weatherCode <= 99) return 'storm';
  
  return isDay ? 'sunny' : 'clear-night';
};

export const getWeatherDescription = (weatherCode) => {
  const codeMap = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Slight or moderate thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  return codeMap[weatherCode] || 'Unknown';
};
