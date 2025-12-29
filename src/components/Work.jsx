import { motion } from "framer-motion";
import { useColor } from "../context/ColorContext";
import { workData } from "../assets/assets";

const Work = () => {
  const { color } = useColor();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false }}
      id="experience"
      className="py-20"
    >
      <div className="w-[80%] mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">
          Work <span style={{ color: color }}>Experience</span>
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
          My professional journey so far
        </p>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-12 ">
            {workData.map((data, index) => (
              <div
                key={index}
                style={{ "--barColor": color }}
                className="relative pl-12 before:content-[''] before:absolute before:left-0 before:w-0.5 before:h-full  before:bg-[var(--barColor)] cursor-pointer hover:-translate-y-2 transition-all duration-300 "
              >
                <div
                  style={{ backgroundColor: color }}
                  className="absolute -left-[11px] top-0 w-6 h-6 rounded-full "
                ></div>
                <div className="shadow-2xl rounded-2xl p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3>{data.role}</h3>
                    <span
                      style={{ backgroundColor: `${color}30` }}
                      className="px-3 py-1  rounded-full text-xs md:text-sm"
                    >
                      {data.duration}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{data.company}</p>
                  <p className="text-gray-600">{data.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Work;
