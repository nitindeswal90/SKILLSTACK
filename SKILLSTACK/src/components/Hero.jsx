import React from 'react'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaGitAlt, FaCode, FaRocket, FaUsers, FaClock } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss } from 'react-icons/si'

const Hero = () => {
  const techIcons = [
    { icon: FaHtml5, color: 'text-orange-500', name: 'HTML5' },
    { icon: FaCss3Alt, color: 'text-blue-500', name: 'CSS3' },
    { icon: FaJs, color: 'text-yellow-500', name: 'JavaScript' },
    { icon: FaReact, color: 'text-cyan-500', name: 'React' },
    { icon: FaNodeJs, color: 'text-green-500', name: 'Node.js' },
    { icon: SiExpress, color: 'text-gray-700', name: 'Express' },
    { icon: SiMongodb, color: 'text-green-600', name: 'MongoDB' },
    { icon: FaGitAlt, color: 'text-red-500', name: 'Git' }
  ]

  const handleEnrollNow = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
  }

  const handleFreeTrial = () => {
    window.open('https://wa.me/919306470336?text=Hi! I want to start my FREE TRIAL for Full Stack Development Course at SkillStack Academy', '_blank')
  }

  return (
    <section id="home" className="min-h-screen flex items-center gradient-bg relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            animate={{
              x: [0, Math.random() * 100, 0],
              y: [0, Math.random() * 100, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            {/* Limited Seats Banner */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-pulse"
            >
              <FaClock className="mr-2" />
              Limited Seats Available - Apply Now!
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              Master <span className="text-yellow-300">Full Stack</span>
              <br />Development
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl lg:text-2xl mb-4 text-blue-100 font-medium"
            >
              Learn. Build. Grow.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg mb-8 text-blue-100 leading-relaxed"
            >
              Transform your career with industry-relevant skills. Learn from expert instructor 
              <strong className="text-yellow-300"> Nitin Deswal</strong> and build real-world projects 
              that get you hired.
            </motion.p>

            {/* Key Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
            >
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <FaRocket className="text-yellow-300" />
                <span className="text-sm font-medium">Job-Oriented</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <FaUsers className="text-yellow-300" />
                <span className="text-sm font-medium">Expert Mentor</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <FaCode className="text-yellow-300" />
                <span className="text-sm font-medium">Real Projects</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={handleEnrollNow}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Enroll Now
              </button>
              <button
                onClick={handleFreeTrial}
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Start Free Trial
              </button>
            </motion.div>
          </motion.div>

          {/* Right Content - Tech Stack */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Technologies You'll Master
              </h3>
              
              <div className="grid grid-cols-4 gap-6">
                {techIcons.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className="bg-white rounded-xl p-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                      <tech.icon className={`text-3xl ${tech.color}`} />
                    </div>
                    <span className="text-white text-xs mt-2 font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Course Duration & Format */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="mt-8 grid grid-cols-2 gap-4"
              >
                <div className="text-center bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-yellow-300">6 Months</div>
                  <div className="text-white text-sm">Duration</div>
                </div>
                <div className="text-center bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-yellow-300">Live</div>
                  <div className="text-white text-sm">Classes</div>
                </div>
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-yellow-400 rounded-full p-3 shadow-lg"
            >
              <FaReact className="text-2xl text-gray-900" />
            </motion.div>
            
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 bg-green-500 rounded-full p-3 shadow-lg"
            >
              <FaNodeJs className="text-2xl text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
