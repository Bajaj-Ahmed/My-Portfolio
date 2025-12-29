import { useColor } from "../context/ColorContext";

const ColorPicker = () => {
  const { color, setColor } = useColor();

  return (
    <div className="fixed top-25 left-1 z-50">
      <label
        className="
          w-11 h-11 rounded-full shadow-xl cursor-pointer
          bg-white/30 backdrop-blur-md border border-white/10
          flex items-center justify-center
          hover:scale-110 transition-all duration-300
        "
        title="Change Theme Color"
      >
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="opacity-0 absolute w-11 h-11 cursor-pointer"
        />

        {/* Visible color preview circle */}
        <div
          className="w-8 h-8 rounded-full border border-white/40 shadow-inner"
          style={{ backgroundColor: color }}
        ></div>
      </label>
    </div>
  );
};

export default ColorPicker;
