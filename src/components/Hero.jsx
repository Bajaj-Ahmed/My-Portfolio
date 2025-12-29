import React, { useState } from "react";
import { motion } from "framer-motion";
import { useColor } from "../context/ColorContext";
import { useHoverLight } from "../hooks/useHoverLight";
import { useHoverDark } from "../hooks/useHoverDark";

const Hero = () => {
  const { color, textColor } = useColor();
  const darkHover = useHoverDark(color, 55);
  const lightHover = useHoverLight(color);
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pt-20 pb-16 "
    >
      <div className="w-[80%] mx-auto  flex flex-col md:flex-row items-center justify-between">
        {/* Left side container */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span style={{ color: color }}>Bajaj Ahmed</span>
          </h1>
          <h2
            style={{ borderRightColor: color }}
            className="text-2xl md:text-4xl font-semibold mb-6 typewriter border-r-[.20rem]"
          >
            MERN Stack Developer
          </h2>
          <p className="text-lg mb-8">
            I create stunning web experiences with modern technologies and
            innovative design.
          </p>
          <div className="flex space-x-4">
            <a
              {...darkHover.events}
              style={{
                backgroundColor: darkHover.color,
                color: textColor,
              }}
              className="px-6 py-3 rounded-lg font-medium transition duration-300"
              href="#projects"
            >
              View Work
            </a>
            <a
              {...lightHover.events}
              style={{
                borderColor: color,
                backgroundColor: lightHover.color,
                color: "black",
              }}
              className="px-6 py-3 border-2 rounded-lg font-medium transition duration-300"
              href="#contact"
            >
              Contact Me
            </a>
          </div>
        </div>
        {/* Right side image */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div>
              <motion.img
                style={{ boxShadow: `inset 0 0 0 9px ${color}50` }}
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 profile-img"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
