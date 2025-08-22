import React from "react";
import { motion } from "framer-motion";
import { User, Code, Lightbulb, Coffee, MapPin, Calendar, GraduationCap, Briefcase } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeInOut" },
  },
};

const AboutPage = () => {
  return (
    <motion.section
      id="about"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 relative overflow-hidden"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
    >
      {/* Professional Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-slate-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold text-white mb-4">About Me</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            The journey behind the code and the passion that drives me to create amazing digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-1 rounded-2xl max-w-md mx-auto">
              <div className="bg-slate-900 rounded-2xl p-4">
                <div className="aspect-square w-full max-w-sm mx-auto">
                  <img
                    src="/img3.jpg"
                    alt="Chathula Madusanka"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Hi, I'm <span className="text-blue-400">Chathula Madusanka</span>
            </h2>
            
            <p className="text-lg text-slate-300 leading-relaxed">
              A passionate and curious Full-Stack Developer based in the vibrant region of Piliyandala, 
              Western Province, Sri Lanka. My journey into the world of technology began with a fascination 
              for how things work, which quickly evolved into a love for crafting digital experiences from the ground up.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              I thrive on the challenge of turning ideas into functional and aesthetically pleasing websites 
              and applications. Whether it's architecting a robust backend, designing an intuitive user interface, 
              or connecting the dots between the front and back end, I find immense satisfaction in the entire 
              development process.
            </p>

            {/* Personal Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="text-blue-400 w-5 h-5" />
                <span>Piliyandala, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Calendar className="text-emerald-400 w-5 h-5" />
                <span>Available for opportunities</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <GraduationCap className="text-purple-400 w-5 h-5" />
                <span>Computer Science Graduate</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Briefcase className="text-orange-400 w-5 h-5" />
                <span>Full-Stack Developer</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills & Qualities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">What Drives Me</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <User className="text-white w-6 h-6" />,
                title: "Dedicated",
                description: "Committed to delivering high-quality solutions with attention to detail",
                gradient: "from-blue-500 to-cyan-500",
                bgGradient: "from-blue-600/20 to-cyan-600/20"
              },
              {
                icon: <Code className="text-white w-6 h-6" />,
                title: "Clean Code",
                description: "Advocate for maintainable, efficient, and well-documented code",
                gradient: "from-emerald-500 to-teal-500",
                bgGradient: "from-emerald-600/20 to-teal-600/20"
              },
              {
                icon: <Lightbulb className="text-white w-6 h-6" />,
                title: "Problem Solver",
                description: "Creative mindset with analytical approach to complex challenges",
                gradient: "from-yellow-500 to-orange-500",
                bgGradient: "from-yellow-600/20 to-orange-600/20"
              },
              {
                icon: <Coffee className="text-white w-6 h-6" />,
                title: "Collaborative",
                description: "Team player who thrives in collaborative environments",
                gradient: "from-purple-500 to-pink-500",
                bgGradient: "from-purple-600/20 to-pink-600/20"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="group relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Card Content */}
                <div className="relative bg-slate-800/60 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 group-hover:border-slate-600/70 transition-all duration-300 shadow-xl group-hover:shadow-2xl group-hover:shadow-slate-900/50">
                  {/* Icon Container */}
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {item.icon}
                  </div>
                  
                  {/* Content */}
                  <h4 className="text-lg font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                    {item.title}
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed group-hover:text-slate-200 transition-colors duration-300">
                    {item.description}
                  </p>
                  
                  {/* Hover Effect Border */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Journey Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">My Journey</h3>
          <p className="text-lg text-slate-300 leading-relaxed text-center max-w-4xl mx-auto">
            I'm constantly learning and exploring new technologies to stay at the forefront of this ever-evolving field. 
            Beyond the lines of code, I believe in the power of collaboration and clear communication. I'm always eager 
            to connect with fellow developers, designers, and anyone passionate about building amazing things.
          </p>
          
          {/* <div className="text-center mt-8">
            <motion.a
              href="#contact"
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-8 rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect!
            </motion.a>
          </div> */}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutPage;