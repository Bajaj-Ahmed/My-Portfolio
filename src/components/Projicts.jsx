import React from "react";
import { motion } from "framer-motion";
import { useColor } from "../context/ColorContext";
import ProjectCard from "./ProjectCard";
import { projects } from "../assets/assets";
import { FaArrowRight } from "react-icons/fa";
import { useHoverLight } from "../hooks/useHoverLight";

const Projicts = () => {
  const { color } = useColor();
  const lightHover = useHoverLight(color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false }}
      id="project"
      className="py-20"
    >
      <div className="w-[80%] mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl text-center font-bold mb-4 ">
          My <span style={{ color: color }}>Projects</span>
        </h2>
        <p className=" text-center text-lg mb-12">
          A selection of my recent work showcasing my skills and expertise in
          web development.
        </p>
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {/* Project Card */}
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            {...lightHover.events}
            style={{
              borderColor: color,
              backgroundColor: lightHover.color,
              color: "black",
            }}
            className="inline-flex items-center justify-center px-6 py-3 border-2 rounded-lg font-medium transition duration-300"
            href="#"
          >
            View More Projects
            <FaArrowRight className="inline ml-2" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default Projicts;
