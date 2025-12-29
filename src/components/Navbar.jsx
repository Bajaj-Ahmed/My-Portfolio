import { useState } from "react";
import { useColor } from "../context/ColorContext";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const { color } = useColor();

  const [hovered, setHovered] = useState(null);

  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="shadow-lg fixed z-50 w-full top-0 bg-white">
      <nav className="w-[80%] h-12 mx-auto flex items-center justify-between">
        <div className="font-bold text-3xl">
          <a
            style={{ color: color }}
            className="titan-one-regular select-none"
            href="/"
          >
            Bajaj
          </a>
        </div>

        <div className="hidden md:flex space-x-10">
          {["Home", "About", "Skills", "Project", "Experience", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  color: hovered === item ? color : "black",
                }}
                className="relative font-bold transition duration-300 group"
              >
                <span>{item}</span>

                <span
                  className="
                  absolute left-0 -bottom-1 h-0.5 w-0 
                  bg-current 
                  transition-all duration-300 
                  group-hover:w-full
                "
                ></span>
              </a>
            )
          )}
        </div>
        <div className="md:hidden">
          {showMenu ? (
            <FaXmark
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>
      </nav>
      <div>
        {showMenu && (
          <div className="w-[250px] mx-auto md:hidden  shadow-2xl h-screen rounded-lg p-4 flex flex-col space-y-4 justify-center text-center">
            {[
              "Home",
              "About",
              "Skills",
              "Projects",
              "Experience",
              "Contact",
            ].map((item) => (
              <a
                onClick={() => setShowMenu(!showMenu)}
                key={item}
                href={`#${item.toLowerCase()}`}
                className=" font-bold "
              >
                <span>{item}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
