---
name: Dynamic Weather CSS Effects
description: Pure CSS keyframe animations for weather-based background effects (Rain, Snow, Sun, and Clouds).
---

# Dynamic Weather CSS Effects

This skill contains the CSS and HTML patterns for creating immersive, high-performance background animations that respond to weather conditions.

## 🌧️ Rain Animation

```css
/* Each .drop is relative to the absolute parent .bg-layer */
.drop {
  position: absolute;
  width: 2px;
  height: 15px;
  background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.8));
  animation: fall linear infinite;
}

@keyframes fall {
  0% { transform: translateY(-100px) rotate(15deg); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(110vh) rotate(15deg); opacity: 0; }
}
```

## ❄️ Snow Animation

```css
/* Each .flake is a blurred circle */
.flake {
  position: absolute;
  width: 6px;
  height: 6px;
  background: white;
  border-radius: 50%;
  filter: blur(1px);
  animation: snowFall linear infinite;
}

@keyframes snowFall {
  0% { transform: translateY(-50px) translateX(0) scale(0.5); opacity: 0.8; }
  100% { transform: translateY(110vh) translateX(100px) scale(1); opacity: 0; }
}
```

## ☀️ Sun/Daylight Glow

```css
/* Use radial-gradient to create a soft sun in the top-right corner */
.sun {
  position: absolute;
  top: -10%;
  right: -5%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,214,117,0.8) 30%, rgba(255,255,255,0) 70%);
  border-radius: 50%;
  animation: pulseSun 10s alternate infinite;
}

@keyframes pulseSun {
  0% { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(1.1); opacity: 1; }
}
```

## ☁️ Floating Clouds

```css
/* Clouds should be horizontally animated and vary in size/opacity */
.cloud {
  position: absolute;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 50px;
  filter: blur(10px);
  animation: floatCloud linear infinite;
}

@keyframes floatCloud {
  0% { transform: translateX(-20vw); opacity: 0.3; }
  50% { opacity: 0.5; }
  100% { transform: translateX(120vw); opacity: 0.3; }
}
```

## 💡 Implementation Hint

In React, use a loop to dynamically generate multiple particles (e.g., 60 drops for rain, 100 flakes for snow) with randomized `left` positions, `animationDuration`, and `animationDelay` to create a more realistic, non-repeating environment.
