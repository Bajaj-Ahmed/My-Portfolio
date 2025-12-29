import { motion } from "framer-motion";
import { useColor } from "../context/ColorContext";
import { useHoverDark } from "../hooks/useHoverDark";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Contact = () => {
  const { color, textColor } = useColor();
  const darkHover = useHoverDark(color, 55);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false }}
      id="contact"
      className="py-20 "
    >
      <div className="w-[80%] mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">
          Get In <span style={{ color: color }}>Touch</span>
        </h2>
        <p className="text-gray-700 text-center max-w-2xl mx-auto mb-16">
          Have a project in mind or want to collaborate? Let's talk!
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form  */}

          <div>
            <form
              action="https://formspree.io/f/mgoerewz"
              method="POST"
              className="space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-gray-600 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full shadow-2xl border border-gray-700 rounded-lg px-4 py-3 outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-600 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full shadow-2xl border border-gray-700 rounded-lg px-4 py-3 outline-none"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-600 mb-2">
                  Your Message
                </label>
                <textarea
                  type="text"
                  name="message"
                  required
                  className="w-full h-40 shadow-2xl border border-gray-700 rounded-lg px-4 py-3 outline-none"
                />
              </div>
              <button
                {...darkHover.events}
                style={{
                  backgroundColor: darkHover.color,
                  color: textColor,
                }}
                type="submit"
                className="w-full px-6 py-3 rounded-lg font-medium transition duration-300 cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
          {/* Contact Information  */}
          <div className="space-y-8 mt-4">
            <div className="flex items-start">
              <div style={{ color: color }} className="text-2xl mr-4">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-600">Chuadanga, Damurhuda</p>
              </div>
            </div>
            <div className="flex items-start">
              <div style={{ color: color }} className="text-2xl mr-4">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-600">bajajahmed1812225@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start">
              <div style={{ color: color }} className="text-2xl mr-4">
                <FaPhone />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Phone</h3>
                <p className="text-gray-600">+880 1795687501</p>
              </div>
            </div>
            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
              <div className="flex space-x-4 ">
                <a
                  href="https://github.com/Bajaj-Ahmed"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: color }}
                  className="text-2xl hover:opacity-75 transition-opacity "
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/bajaj-ahmed"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: color }}
                  className="text-2xl hover:opacity-75 transition-opacity "
                >
                  <FaLinkedin />
                </a>
                <a
                  href="#"
                  style={{ color: color }}
                  className="text-2xl hover:opacity-75 transition-opacity "
                >
                  <FaXTwitter />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
