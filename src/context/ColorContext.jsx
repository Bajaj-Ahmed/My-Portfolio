import { createContext, useContext, useState } from "react";

const ColorContext = createContext();

export const ColorProvider = ({ children }) => {
  const [color, setColor] = useState("#000000");

  const getTextColor = (bg) => {
    const r = parseInt(bg.substr(1, 2), 16);
    const g = parseInt(bg.substr(3, 2), 16);
    const b = parseInt(bg.substr(5, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 150 ? "black" : "white";
  };

  const textColor = getTextColor(color);

  // const darkenColor = (hex, amount = 25) => {
  //   let c = hex.replace("#", "");
  //   let r = parseInt(c.substring(0, 2), 16);
  //   let g = parseInt(c.substring(2, 4), 16);
  //   let b = parseInt(c.substring(4, 6), 16);

  //   r = Math.max(0, r - amount);
  //   g = Math.max(0, g - amount);
  //   b = Math.max(0, b - amount);

  //   return `rgb(${r}, ${g}, ${b})`;
  // };

  // const darkColor = darkenColor(color);

  return (
    <ColorContext.Provider value={{ color, setColor, textColor }}>
      {children}
    </ColorContext.Provider>
  );
};

export const useColor = () => useContext(ColorContext);
