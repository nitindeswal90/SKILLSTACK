import React from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaLinkedin, FaInstagram, FaYoutube, FaFacebook, FaArrowUp, FaGraduationCap, FaCode, FaUsers, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Course Syllabus', href: '#syllabus' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' }
  ]

  const courses = [
    'Full Stack Development',
    'Frontend Development',
    'Backend Development',
    'MERN Stack',
    'React.js',
    'Node.js',
    'MongoDB',
    'JavaScript'
  ]

  const socialLinks = [
    {
      icon: FaFacebook,
      name: "Facebook",
      url: "#",
      color: "hover:text-blue-400"
    },
    {
      icon: FaInstagram,
      name: "Instagram",
      url: "#",
      color: "hover:text-pink-400"
    },
    {
      icon: FaLinkedin,
      name: "LinkedIn",
      url: "#",
      color: "hover:text-blue-300"
    },
    {
      icon: FaYoutube,
      name: "YouTube",
      url: "#",
      color: "hover:text-red-400"
    }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-6xl">
          <FaCode />
        </div>
        <div className="absolute top-20 right-20 text-4xl">
          <FaGraduationCap />
        </div>
        <div className="absolute bottom-20 left-20 text-5xl">
          <FaUsers />
        </div>
        <div className="absolute bottom-10 right-10 text-3xl">
          <FaCode />
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12">
          {/* Academy Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">
                  SkillStack <span className="text-primary-400">Academy</span>
                </h3>
                <p className="text-gray-400 text-sm">Learn. Build. Grow.</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed">
              Empowering the next generation of developers with cutting-edge skills and industry expertise. 
              Transform your career with our comprehensive Full Stack Development program.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary-400">500+</div>
                <div className="text-xs text-gray-400">Students</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary-400">95%</div>
                <div className="text-xs text-gray-400">Placement</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">6</div>
                <div className="text-xs text-gray-400">Months</div>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6 text-primary-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span className="w-1 h-1 bg-primary-400 rounded-full group-hover:w-2 transition-all duration-300"></span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6 text-secondary-400">Technologies</h4>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <span className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center space-x-2 group cursor-pointer">
                    <span className="w-1 h-1 bg-secondary-400 rounded-full group-hover:w-2 transition-all duration-300"></span>
                    <span>{course}</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6 text-yellow-400">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>DRDA Jind, Above Balaji Dato Ka Hospital</p>
                  <p>Jind, Haryana - 126102</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaPhone className="text-yellow-400 flex-shrink-0" />
                <a 
                  href="tel:9306470336"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +91 9306470336
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-yellow-400 flex-shrink-0" />
                <a 
                  href="mailto:info@skillstackacademy.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  info@skillstackacademy.com
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <FaWhatsapp className="text-green-400 flex-shrink-0" />
                <a 
                  href="https://wa.me/919306470336"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="text-lg font-semibold mb-4">Follow Us</h5>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-400 ${social.color} transition-colors duration-300 text-xl`}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600/20 to-secondary-600/20 rounded-2xl p-8 mb-12 border border-primary-600/30"
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated with SkillStack Academy</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Get the latest updates on new courses, tech trends, and exclusive offers directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-primary-400 text-white"
              />
              <button className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2024 SkillStack Academy. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Designed & Developed with <FaHeart className="inline text-red-400 mx-1" /> by SkillStack Team
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Refund Policy
              </a>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
            >
              <FaArrowUp />
            </button>
          </div>
        </motion.div>

        {/* Academy Watermark */}
        <div className="absolute bottom-4 right-4 opacity-10">
          <div className="text-6xl font-bold text-primary-600 transform rotate-12">
            SkillStack
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
