import { motion } from "framer-motion";
import { FaReact } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { DiMongodb } from "react-icons/di";

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="skills"
      className="py-20 "
    >
      <div className="w-[80%] mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl text-center font-bold mb-6 ">
          Skills <span> & </span> Expertise
        </h2>
        <p className="text-gray-800 text-center max-w-2xl mx-auto mb-16">
          A showcase of my technical proficiencies and areas of expertise
        </p>
        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {/* Skill Item */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-4">
              <FaJs className=" inline-block mr-2 text-2xl text-yellow-500" />
              JavaScript
            </h3>
            <p>
              Experienced in ES6+, asynchronous programming, and DOM
              manipulation.
            </p>
          </div>
          {/* Skill Item */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-4">
              <FaReact className=" inline-block mr-2 text-2xl text-blue-500" />{" "}
              React
            </h3>
            <p>
              Proficient in building SPAs using React, hooks, and state
              management.
            </p>
          </div>
          {/* Skill Item */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-4">
              <FaNodeJs className=" inline-block mr-2 text-2xl text-green-600" />{" "}
              Node.js
            </h3>
            <p>
              Skilled in server-side development with Express and RESTful APIs.
            </p>
          </div>
          {/* Skill Item */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-4">
              <DiMongodb className=" inline-block mr-2 text-2xl text-green-800" />
              MongoDB
            </h3>
            <p>
              Experienced in designing schemas and performing CRUD operations.
            </p>
          </div>
          {/* Add more skills as needed */}
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
