import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillsData = [
    {
      category: "Frontend Development",
      skills: [
        { name: "React", level: 90, color: "from-blue-500 to-cyan-500" },
        { name: "HTML", level: 95, color: "from-orange-500 to-red-500" },
        { name: "CSS", level: 90, color: "from-blue-600 to-purple-600" },
        { name: "Tailwind CSS", level: 85, color: "from-cyan-400 to-blue-500" },
      ]
    },
    {
      category: "Backend Development",
      skills: [
        { name: "Spring Boot", level: 80, color: "from-green-500 to-emerald-500" },
        { name: "MERN Stack", level: 85, color: "from-green-600 to-blue-600" },
        { name: "PHP", level: 75, color: "from-purple-500 to-indigo-500" },
        { name: "Java", level: 80, color: "from-red-500 to-orange-500" },
      ]
    },
    {
      category: "Tools & Technologies",
      skills: [
        { name: "Git & GitHub", level: 85, color: "from-gray-700 to-gray-900" },
        { name: "VS Code", level: 90, color: "from-blue-500 to-purple-500" },
        { name: "Postman", level: 80, color: "from-orange-500 to-red-500" },
        { name: "MongoDB", level: 75, color: "from-green-500 to-emerald-500" },
      ]
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div id="skills" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 relative overflow-hidden">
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
          <h1 className="text-5xl font-bold text-white mb-4">Skills & Expertise</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            My technical skills and technologies I work with to create amazing digital experiences.
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="space-y-16">
          {skillsData.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            >
              <h2 className="text-3xl font-bold text-white mb-8 text-center">
                {category.category}
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    variants={fadeInUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                    className="group relative overflow-hidden"
                  >
                    <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg p-4 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-500 hover:bg-slate-800/40">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-base font-semibold text-white group-hover:text-slate-100 transition-colors duration-300">
                          {skill.name}
                        </h3>
                        <span className="text-slate-400 font-medium text-xs bg-slate-700/50 px-2 py-0.5 rounded-full">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className="relative">
                        <div className="w-full bg-slate-700/30 rounded-full h-1.5 mb-2 overflow-hidden">
                          <motion.div
                            className={`h-1.5 rounded-full bg-gradient-to-r ${skill.color} shadow-lg`}
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1.5, delay: skillIndex * 0.1 + 0.5, ease: "easeOut" }}
                          />
                        </div>
                        
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>Beginner</span>
                          <span>Expert</span>
                        </div>
                      </div>
                      
                      {/* Subtle hover effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-lg`}></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technology Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Technology Stack
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "React", icon: "⚛️", color: "from-blue-500 to-cyan-500" },
              { name: "Spring Boot", icon: "🍃", color: "from-green-500 to-emerald-500" },
              { name: "MERN", icon: "📊", color: "from-green-600 to-blue-600" },
              { name: "PHP", icon: "🐘", color: "from-purple-500 to-indigo-500" },
              { name: "HTML", icon: "🌐", color: "from-orange-500 to-red-500" },
              { name: "CSS", icon: "🎨", color: "from-blue-600 to-purple-600" },
              { name: "Tailwind", icon: "💨", color: "from-cyan-400 to-blue-500" },
              { name: "Java", icon: "☕", color: "from-red-500 to-orange-500" },
              { name: "Git", icon: "📝", color: "from-gray-700 to-gray-900" },
              { name: "VS Code", icon: "💻", color: "from-blue-500 to-purple-500" },
              { name: "Postman", icon: "📮", color: "from-orange-500 to-red-500" },
              { name: "MongoDB", icon: "🍃", color: "from-green-500 to-emerald-500" },
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                whileHover={{ y: -3, scale: 1.02 }}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg p-3 border border-slate-700/30 group-hover:border-slate-600/50 transition-all duration-500 text-center hover:bg-slate-800/40">
                  <div className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">{tech.icon}</div>
                  <h3 className="text-white font-medium text-xs mb-1 group-hover:text-slate-100 transition-colors duration-300">{tech.name}</h3>
                  <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${tech.color} rounded-full transition-all duration-500 mx-auto`} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-20 text-center"
        >
          <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">Always Learning</h3>
            <p className="text-slate-300 text-lg">
              I'm constantly expanding my skill set and staying up-to-date with the latest technologies 
              and best practices in web development.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;