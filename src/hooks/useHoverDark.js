import { useState } from "react";

const darkenColor = (hex, amount = 20) => {
  let c = hex.replace("#", "");
  let r = parseInt(c.substring(0, 2), 16);
  let g = parseInt(c.substring(2, 4), 16);
  let b = parseInt(c.substring(4, 6), 16);

  r = Math.max(0, r - amount);
  g = Math.max(0, g - amount);
  b = Math.max(0, b - amount);

  return `rgb(${r}, ${g}, ${b})`;
};

export const useHoverDark = (color, darkAmount = 25) => {
  const [hovered, setHovered] = useState(false);

  const darkColor = darkenColor(color, darkAmount);

  const events = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  };

  return {
    hovered,
    color: hovered ? darkColor : color,
    events,
  };
};
