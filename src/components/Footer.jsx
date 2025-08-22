import React from "react";
import { FaGithub, FaLinkedinIn, FaTwitter, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600"></div>

      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-600/5 rounded-full blur-2xl"></div>
        <div className="absolute top-10 right-10 w-40 h-40 bg-indigo-600/5 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Chathula Madusanka
            </h2>
            <p className="text-slate-300 mb-4 leading-relaxed">
              Full-Stack Developer passionate about creating modern web experiences with cutting-edge technologies.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="https://github.com/Chathula0X"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800/50 backdrop-blur-md rounded-full flex items-center justify-center border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300 hover:scale-110"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaGithub size={18} className="text-white" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/chathula-madusanka/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800/50 backdrop-blur-md rounded-full flex items-center justify-center border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300 hover:scale-110"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaLinkedinIn size={18} className="text-white" />
              </motion.a>
              <motion.a
                href="https://twitter.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800/50 backdrop-blur-md rounded-full flex items-center justify-center border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300 hover:scale-110"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTwitter size={18} className="text-white" />
              </motion.a>
              <motion.a
                href="mailto:contact@example.com"
                className="w-10 h-10 bg-slate-800/50 backdrop-blur-md rounded-full flex items-center justify-center border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300 hover:scale-110"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaEnvelope size={18} className="text-white" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-slate-300 hover:text-blue-400 transition duration-300 text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-slate-300 hover:text-blue-400 transition duration-300 text-left"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="text-slate-300 hover:text-blue-400 transition duration-300 text-left"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('skills')}
                  className="text-slate-300 hover:text-blue-400 transition duration-300 text-left"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-slate-300 hover:text-blue-400 transition duration-300 text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
            <ul className="space-y-3">
              <li className="text-slate-300">Web Development</li>
              <li className="text-slate-300">Frontend Development</li>
              <li className="text-slate-300">Backend Development</li>
              <li className="text-slate-300">Full-Stack Solutions</li>
              <li className="text-slate-300">UI/UX Design</li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Get In Touch</h3>
            <div className="space-y-3">
              <p className="text-slate-300">
                <span className="text-blue-400">Email:</span><br />
                konarashan@gmail.com
              </p>
              <p className="text-slate-300">
                <span className="text-blue-400">Location:</span><br />
                Malabe, Sri Lanka
              </p>
              <p className="text-slate-300">
                <span className="text-blue-400">Available:</span><br />
                For new opportunities
              </p>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50 mb-12 shadow-xl"
        >
          
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-slate-400 text-sm mb-4 md:mb-0"
            >
              &copy; {new Date().getFullYear()} Chathula Madusanka. All rights reserved.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex space-x-6 text-sm text-slate-400"
            >
              <a href="#" className="hover:text-blue-400 transition duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-blue-400 transition duration-300">Terms of Service</a>
              <span>Made with ❤️ in Sri Lanka</span>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
