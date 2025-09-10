import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaLinkedin, FaInstagram, FaYoutube, FaFacebook, FaPaperPlane, FaUser, FaGraduationCap } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'Full Stack Development',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')

  const contactInfo = [
    {
      icon: FaPhone,
      title: "Call Us",
      details: "+91 9306470336",
      action: () => window.open('tel:9306470336', '_self'),
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      details: "+91 9306470336",
      action: () => window.open('https://wa.me/919306470336?text=Hi! I want to know more about Full Stack Development Course', '_blank'),
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: FaEnvelope,
      title: "Email Us",
      details: "info@skillstackacademy.com",
      action: () => window.open('mailto:info@skillstackacademy.com', '_self'),
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Visit Us",
      details: "DRDA Jind, Above Balaji Dato Ka Hospital",
      action: () => document.getElementById('location').scrollIntoView({ behavior: 'smooth' }),
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ]

  const socialLinks = [
    {
      icon: FaFacebook,
      name: "Facebook",
      url: "#",
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: FaInstagram,
      name: "Instagram",
      url: "#",
      color: "bg-pink-600 hover:bg-pink-700"
    },
    {
      icon: FaLinkedin,
      name: "LinkedIn",
      url: "#",
      color: "bg-blue-700 hover:bg-blue-800"
    },
    {
      icon: FaYoutube,
      name: "YouTube",
      url: "#",
      color: "bg-red-600 hover:bg-red-700"
    }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('success')
      setIsSubmitting(false)
      
      // Send WhatsApp message with form data
      const message = `Hi! I'm interested in the ${formData.course} course.
      
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}

Please contact me for more details.`
      
      window.open(`https://wa.me/919306470336?text=${encodeURIComponent(message)}`, '_blank')
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: 'Full Stack Development',
        message: ''
      })
      
      setTimeout(() => setSubmitStatus(''), 3000)
    }, 2000)
  }

  return (
    <section id="contact" className="py-20 bg-white">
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
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start your journey? Contact us today and take the first step towards your dream career
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                <FaPaperPlane className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Send us a Message</h3>
                <p className="text-gray-600">We'll get back to you within 24 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 transition-colors"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Course Interest
                </label>
                <div className="relative">
                  <FaGraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 transition-colors appearance-none"
                  >
                    <option value="Full Stack Development">Full Stack Development</option>
                    <option value="Frontend Development">Frontend Development</option>
                    <option value="Backend Development">Backend Development</option>
                    <option value="MERN Stack">MERN Stack</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 transition-colors resize-none"
                  placeholder="Tell us about your goals and any questions you have..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-center"
                >
                  ✅ Message sent successfully! We'll contact you soon.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Methods */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={info.action}
                  className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 border-transparent hover:border-primary-200"
                >
                  <div className={`w-14 h-14 ${info.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <info.icon className={`text-2xl ${info.color}`} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 group-hover:text-primary-600 transition-colors">
                      {info.title}
                    </h4>
                    <p className="text-gray-600">{info.details}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Follow Us on Social Media
              </h3>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 ${social.color} text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl`}
                  >
                    <social.icon className="text-xl" />
                  </motion.a>
                ))}
              </div>
              <p className="text-center text-gray-600 mt-4 text-sm">
                Stay updated with our latest courses, tips, and success stories
              </p>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8 border-2 border-primary-100"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Quick Actions
              </h3>
              <div className="space-y-4">
                <button
                  onClick={() => window.open('https://wa.me/919306470336?text=Hi! I want to book a FREE trial class', '_blank')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <FaWhatsapp />
                  <span>Book Free Trial</span>
                </button>
                <button
                  onClick={() => window.open('tel:9306470336', '_self')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <FaPhone />
                  <span>Call Now</span>
                </button>
                <button
                  onClick={() => document.getElementById('syllabus').scrollIntoView({ behavior: 'smooth' })}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <FaGraduationCap />
                  <span>View Syllabus</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h3>
            <p className="text-xl mb-8 opacity-90">
              Join 500+ successful developers who started their journey with us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.open('https://wa.me/919306470336?text=Hi! I want to enroll in Full Stack Development Course', '_blank')}
                className="bg-white text-primary-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Enroll Now
              </button>
              <button
                onClick={() => window.open('https://wa.me/919306470336?text=Hi! I want to schedule a free consultation', '_blank')}
                className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
              >
                Free Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
