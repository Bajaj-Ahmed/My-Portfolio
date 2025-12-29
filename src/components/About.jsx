import { motion } from "framer-motion";
import { useColor } from "../context/ColorContext";
import { TbFileCv } from "react-icons/tb";
import { useHoverDark } from "../hooks/useHoverDark";

const About = () => {
  const { color, textColor } = useColor();
  const darkHover = useHoverDark(color, 55);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 "
    >
      <div className="w-[80%] mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl text-center font-bold mb-6 ">
          About <span style={{ color: color }}>Me</span>
        </h2>
        <p className="text-gray-800 text-center max-w-2xl mx-auto mb-16">
          Get to know more about my background and passion
        </p>
        {/* Image + my journey */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div className="md:w-1/2 rounded-2xl overflow-hidden">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-full h-full object-cover"
              src="/bajaj.jpg"
              alt="Profile Picture"
            />
          </div>
          {/* My Journey */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
            className="md:w-1/2 text-gray-800"
          >
            <div className="rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
              <p className="mb-6 ">
                I embarked on my coding journey driven by a passion for
                technology and problem-solving. Over the years, I've honed my
                skills in the MERN stack, building dynamic and responsive web
                applications. My commitment to continuous learning and growth
                fuels my drive to create innovative solutions that make a
                difference.
              </p>
              <p className="mb-12">
                Beyond coding, I enjoy collaborating with like-minded
                individuals and contributing to open-source projects. I'm
                excited about the future of web development and eager to take on
                new challenges that push the boundaries of what's possible.
              </p>
              {/* Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                <div
                  style={{ boxShadow: `0px 0px 20px 3px ${color}50` }}
                  className=" rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  <h4 className="text-xl font-semibold mb-2">Experience</h4>
                  <p className="text-gray-400">2+ Years</p>
                </div>
                <div
                  style={{ boxShadow: `0px 0px 20px 3px ${color}50` }}
                  className=" rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  <h4 className="text-xl font-semibold mb-2">Completed</h4>
                  <p className="text-gray-400">15+ Projects</p>
                </div>
                <div
                  style={{ boxShadow: `0px 0px 20px 3px ${color}50` }}
                  className=" rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  <h4 className="text-xl font-semibold mb-2">Support</h4>
                  <p className="text-gray-400">Online 24/7</p>
                </div>
              </div>
              <a
                {...darkHover.events}
                style={{
                  backgroundColor: darkHover.color,
                  color: textColor,
                }}
                className="px-6 py-4 rounded-lg font-medium transition duration-300 flex items-center w-45 justify-center"
                href="#"
              >
                Download CV <TbFileCv className="inline-block ml-2 text-2xl" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
