# 🌤️ Dynamic Glassmorphic Weather App

A beautiful, fully interactive web application built with **React** and **Vite**, designed to provide real-time weather data and 7-day extended forecasts for any city across the globe.

---

## ✨ Features

- **Live Weather Tracking:** Instantly fetch metrics like current temperature, feels-like temperature, wind speed, wind direction, and humidity for any city globally.
- **7-Day Extended Forecast:** Seamless side-by-side floating panels mapping out the atmospheric trends over the coming week.
- **Dynamic Background Rendering:** Interactive, pure CSS background elements that animate based on the real-time weather conditions of the target city (Sun rays for clear skies, falling droplets for rain, rolling clouds for dreary days, and snow clusters).
- **Intelligent Timezones:** Precise calculation of the target city's localized time.
- **Premium Glassmorphism Aesthetic:** Modern, sleek, frosted glass UI components leveraging precise transparency levels and CSS blending.
- **Smooth `framer-motion` Layouts:** Spring-calculated micro-animations and smooth layout transitions as data updates.
- **Zero-Key Architecture:** Entirely powered by the [Open-Meteo REST API](https://open-meteo.com/), which requires zero authentication keys, saving administration overhead and ensuring maximum open-source accessibility.

## 🛠️ Technology Stack

- **Core:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** Custom Vanilla CSS tailored for dynamic layouts and Glassmorphism 
- **Icons:** [Lucide-React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Data Source:** [Open-Meteo Geocoding & Weather Forecast API](https://open-meteo.com/)

---

## 🚀 Quick Start / Local Setup

Follow these steps to run the application locally.

### 1. Clone the repository
```bash
git clone https://github.com/shreemehta-98/weather-app.git
cd weather-app
```

### 2. Install dependencies
Ensure you have Node.js installed on your machine.
```bash
npm install
```

### 3. Spin up the Development Server
```bash
npm run dev
```

The application will typically start hosting immediately on: `http://localhost:5173/`

---

## 📸 Overview of UI Structure

We decided to stay independent from heavyweight styling frameworks like TailwindCSS or Bootstrap. All layout and glass styling is generated manually via CSS variables in `index.css`. This enforces high modularity and keeps the bundle incredibly light while supporting heavy 3D-like glass reflections.

### Key Components
- `App.jsx`: Central routing component mapping states efficiently without global state providers.
- `WeatherCard.jsx`: Handles presentation of current time and weather statistics.
- `WeatherBackground.jsx`: Interprets WMO Weather Codes mapping them to the animated `div` particles.
- `ForecastList.jsx`: Slices Open-Meteo's `daily` timeline to present the 7 upcoming days accurately.

---

## 🤝 Open Source Note
Because the data relies purely on public API interfaces, no `.env` files or API administration is necessary. You can fork and experiment freely!
