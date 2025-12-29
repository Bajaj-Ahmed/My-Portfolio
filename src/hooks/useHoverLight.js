import { useState } from "react";

const lightenColor = (hex, amount = 25) => {
  let c = hex.replace("#", "");
  let r = parseInt(c.substring(0, 2), 16);
  let g = parseInt(c.substring(2, 4), 16);
  let b = parseInt(c.substring(4, 6), 16);

  r = Math.min(255, r + amount);
  g = Math.min(255, g + amount);
  b = Math.min(255, b + amount);

  return `rgb(${r}, ${g}, ${b})`;
};

export const useHoverLight = (color, amount = 95) => {
  const [hovered, setHovered] = useState(false);

  const lightColor = lightenColor(color, amount);

  const events = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  };

  return {
    hovered,
    color: hovered ? lightColor : "#ffffff",
    events,
  };
};
