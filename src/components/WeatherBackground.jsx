import React, { useEffect } from 'react';

const WeatherBackground = ({ category }) => {
  // Update body background CSS based on category
  useEffect(() => {
    let bgGrad = 'var(--night-grad)';
    switch (category) {
      case 'sunny':
      case 'clear-night':
        bgGrad = category === 'sunny' ? 'var(--sunny-grad)' : 'var(--night-grad)';
        break;
      case 'cloudy':
        bgGrad = 'var(--cloudy-grad)';
        break;
      case 'rain':
        bgGrad = 'var(--rain-grad)';
        break;
      case 'snow':
        bgGrad = 'var(--snow-grad)';
        break;
      case 'storm':
        bgGrad = 'var(--storm-grad)';
        break;
      default:
        bgGrad = 'var(--night-grad)';
    }
    document.body.style.background = bgGrad;
  }, [category]);

  const renderSunny = () => (
    <>
      <div className="sun"></div>
    </>
  );

  const renderRain = () => {
    const drops = [];
    for (let i = 0; i < 60; i++) {
      const left = Math.random() * 100 + 'vw';
      const animDuration = 0.5 + Math.random() * 0.5 + 's';
      const animDelay = Math.random() * 2 + 's';
      drops.push(
        <div 
          key={i} 
          className="drop" 
          style={{ left, animationDuration: animDuration, animationDelay: animDelay }}
        ></div>
      );
    }
    return drops;
  };

  const renderSnow = () => {
    const flakes = [];
    for (let i = 0; i < 100; i++) {
      const left = Math.random() * 100 + 'vw';
      const animDuration = 5 + Math.random() * 5 + 's';
      const animDelay = Math.random() * 5 + 's';
      const size = Math.random() * 5 + 3 + 'px';
      flakes.push(
        <div 
          key={i} 
          className="flake" 
          style={{ left, width: size, height: size, animationDuration: animDuration, animationDelay: animDelay }}
        ></div>
      );
    }
    return flakes;
  };

  const renderClouds = () => {
    const clouds = [];
    for (let i = 0; i < 8; i++) {
      const top = Math.random() * 50 + 'vh';
      const animDuration = 30 + Math.random() * 30 + 's';
      const animDelay = -Math.random() * 30 + 's'; // Start at different positions
      const width = 150 + Math.random() * 250 + 'px';
      const height = 50 + Math.random() * 100 + 'px';
      clouds.push(
        <div 
          key={i} 
          className="cloud" 
          style={{ top, width, height, animationDuration: animDuration, animationDelay: animDelay }}
        ></div>
      );
    }
    return clouds;
  };

  return (
    <div className="bg-layer">
      {category === 'sunny' && renderSunny()}
      {(category === 'cloudy' || category === 'storm') && renderClouds()}
      {(category === 'rain' || category === 'storm') && renderRain()}
      {category === 'snow' && renderSnow()}
    </div>
  );
};

export default WeatherBackground;
