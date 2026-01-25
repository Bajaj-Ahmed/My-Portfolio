import { useColor } from "../context/ColorContext";
import { useHoverLight } from "../hooks/useHoverLight";
import { useHoverDark } from "../hooks/useHoverDark";

const ProjectCard = ({ title, description, image, tech, demo, code }) => {
  const { color, textColor } = useColor();
  const darkHover = useHoverDark(color, 55);
  const lightHover = useHoverLight(color);

  return (
    <div className="rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer shadow-lg bg-white">
      <img src={image} alt={title} className="w-full h-60 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="mb-4 text-gray-600">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((techItem, index) => (
            <span
              key={index}
              style={{ backgroundColor: `${color}30` }}
              className=" text-gray-800 px-3 py-1 rounded-full text-sm"
            >
              {techItem}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <a
            {...darkHover.events}
            style={{
              backgroundColor: darkHover.color,
              color: textColor,
            }}
            className="flex-1 text-center px-4 py-2 rounded-lg font-medium transition duration-300"
            target="_blank"
            href={demo}
          >
            View Demo
          </a>
          <a
            {...lightHover.events}
            style={{
              borderColor: color,
              backgroundColor: lightHover.color,
              color: "black",
            }}
            className="flex-1 text-center px-4 py-2 border-2 rounded-lg font-medium transition duration-300"
            target="_blank"
            href={code}
          >
            Code
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
