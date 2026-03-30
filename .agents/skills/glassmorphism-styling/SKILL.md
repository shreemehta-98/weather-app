---
name: Premium Glassmorphism Styling
description: CSS tokens and design patterns for building modern, high-quality "frosted glass" user interfaces.
---

# Premium Glassmorphism Styling

This skill defines the design tokens and hierarchy for building clean, modern "Glass" UIs with frosted blur effects.

## 🎨 Global Tokens (CSS Variables)

Define these in `:root` to maintain design consistency across your application:

```css
:root {
  --glass-bg: rgba(255, 255, 255, 0.15); /* Semi-transparent white */
  --glass-border: rgba(255, 255, 255, 0.25); /* Subtle white border */
  --glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37); /* Soft colored shadow */
  --text-primary: #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.7);
}
```

## 🪜 Structure for Cards & Panels

Ensure you apply `backdrop-filter: blur(14px)` to achieve the "frosted" look:

```css
.card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  padding: 2rem;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: var(--glass-shadow);
  position: relative;
  overflow: hidden;
}

/* Optional Shine Effect Overlay */
.card::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    to right,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: skewX(-20deg);
  animation: shine 6s infinite;
}

@keyframes shine {
  0% { left: -100%; }
  20% { left: 200%; }
  100% { left: 200%; }
}
```

## 💡 Best Practices

- **Contrast:** Always use high-contrast text color (Pure White or Very Dark Gray) against glass backgrounds.
- **Layers:** Use varying blur amounts (e.g., `8px` for secondary panels and `20px` for main cards) to create visual hierarchy.
- **Z-Index:** Ensure glass elements sit on top of dynamic backgrounds for the best effect.
