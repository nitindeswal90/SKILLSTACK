import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaCode, FaUsers, FaTrophy, FaLinkedin, FaGithub, FaTwitter, FaSchool } from 'react-icons/fa'

const About = () => {
  const stats = [
    { icon: FaUsers, number: '500+', label: 'Students Trained' },
    { icon: FaCode, number: '50+', label: 'Projects Built' },
    { icon: FaTrophy, number: '95%', label: 'Placement Rate' },
    { icon: FaGraduationCap, number: '6', label: 'Months Program' }
  ]

  const achievements = [
    'BTech in Computer Science Engineering',
    'Full Stack Developer at Masai School',
    '2+ Years of Industry Experience',
    'Expert in MERN Stack Development',
    'Specialized in Modern Web Technologies',
    'Passionate about Teaching & Mentoring'
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            About <span className="text-gradient">SkillStack Academy</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering the next generation of developers with cutting-edge skills and industry expertise
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Academy Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              Why SkillStack Academy?
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At SkillStack Academy, we believe in transforming passionate individuals into skilled 
              full-stack developers. Our comprehensive curriculum is designed to bridge the gap 
              between academic learning and industry requirements.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Located in the heart of Jind, we provide world-class education with personalized 
              attention, ensuring every student gets the support they need to succeed in their 
              tech career journey.
            </p>

            {/* Key Points */}
            <div className="space-y-4">
              {[
                'Industry-aligned curriculum with latest technologies',
                'Hands-on learning with real-world projects',
                'One-on-one mentorship and career guidance',
                'Job placement assistance and interview preparation',
                'Flexible learning schedules for working professionals'
              ].map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <stat.icon className="text-4xl text-primary-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Teacher Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            {/* Teacher Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="relative inline-block">
                <div className="w-48 h-48 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                  <span className="text-6xl font-bold text-white">ND</span>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 rounded-full p-3 shadow-lg">
                  <FaCode className="text-2xl text-gray-900" />
                </div>
              </div>
              
              {/* Social Links */}
              <div className="flex justify-center space-x-4 mt-6">
                <a href="#" className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                  <FaLinkedin />
                </a>
                <a href="#" className="p-3 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors">
                  <FaGithub />
                </a>
                <a href="#" className="p-3 bg-blue-400 text-white rounded-full hover:bg-blue-500 transition-colors">
                  <FaTwitter />
                </a>
              </div>
            </motion.div>

            {/* Teacher Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
                  Nitin Deswal
                </h3>
                <div className="flex items-center space-x-2 mb-6">
                  <span className="text-lg text-primary-600 font-semibold">Full Stack Developer</span>
                  <span className="text-gray-400">•</span>
                  <div className="flex items-center space-x-1">
                    <FaSchool className="text-red-500" />
                    <span className="text-lg text-gray-600">Masai School</span>
                  </div>
                </div>
                
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  With a strong foundation in Computer Science Engineering and extensive experience 
                  as a Full Stack Developer at Masai School, Nitin brings real-world industry 
                  expertise to the classroom. His passion for teaching and mentoring has helped 
                  hundreds of students transition into successful tech careers.
                </p>

                {/* Achievements */}
                <div className="grid md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3 bg-gray-50 rounded-lg p-3"
                    >
                      <div className="w-2 h-2 bg-secondary-600 rounded-full"></div>
                      <span className="text-gray-700 font-medium">{achievement}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  viewport={{ once: true }}
                  className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg border-l-4 border-primary-600"
                >
                  <p className="text-lg text-gray-700 italic mb-2">
                    "My goal is not just to teach coding, but to inspire and empower students 
                    to become problem solvers and innovators in the tech industry."
                  </p>
                  <cite className="text-primary-600 font-semibold">- Nitin Deswal</cite>
                </motion.blockquote>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Join hundreds of successful developers who started their career with us
          </p>
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-lg px-8 py-4"
          >
            Get Started Today
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default About
