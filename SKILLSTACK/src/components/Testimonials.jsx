import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight, FaUser, FaLinkedin, FaGithub } from 'react-icons/fa'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Full Stack Developer",
      company: "TCS",
      image: "RS",
      rating: 5,
      text: "SkillStack Academy completely transformed my career. The hands-on approach and real-world projects gave me the confidence to crack interviews at top companies. Nitin sir's teaching methodology is exceptional!",
      linkedin: "#",
      github: "#"
    },
    {
      id: 2,
      name: "Priya Singh",
      role: "React Developer",
      company: "Infosys",
      image: "PS",
      rating: 5,
      text: "Best decision I made for my career! The curriculum is perfectly aligned with industry needs. The placement support helped me land my dream job. Highly recommend to anyone serious about web development.",
      linkedin: "#",
      github: "#"
    },
    {
      id: 3,
      name: "Amit Kumar",
      role: "MERN Stack Developer",
      company: "Wipro",
      image: "AK",
      rating: 5,
      text: "From zero coding knowledge to becoming a full stack developer in 6 months - this seemed impossible until I joined SkillStack Academy. The personalized attention and project-based learning made all the difference.",
      linkedin: "#",
      github: "#"
    },
    {
      id: 4,
      name: "Sneha Patel",
      role: "Frontend Developer",
      company: "Accenture",
      image: "SP",
      rating: 5,
      text: "The free trial convinced me to join, and I never looked back! The modern teaching methods and continuous support even after course completion sets SkillStack Academy apart from others.",
      linkedin: "#",
      github: "#"
    },
    {
      id: 5,
      name: "Vikash Yadav",
      role: "Backend Developer",
      company: "Capgemini",
      image: "VY",
      rating: 5,
      text: "Excellent course structure and amazing mentor! The real-world projects in the curriculum gave me practical experience that employers value. Got placed within 2 weeks of course completion.",
      linkedin: "#",
      github: "#"
    },
    {
      id: 6,
      name: "Anjali Gupta",
      role: "Full Stack Developer",
      company: "HCL Technologies",
      image: "AG",
      rating: 5,
      text: "The small batch size ensured I got personal attention for all my doubts. The interview preparation and resume building sessions were incredibly helpful. Thank you SkillStack Academy!",
      linkedin: "#",
      github: "#"
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index)
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={`${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <section id="testimonials" className="py-20 bg-white">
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
            What Our <span className="text-gradient">Students Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real success stories from our graduates who are now working at top companies
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="relative bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 lg:p-12 shadow-xl">
            {/* Quote Icon */}
            <FaQuoteLeft className="text-4xl text-primary-600 mb-6 opacity-50" />
            
            {/* Testimonial Content */}
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              
              {/* Rating */}
              <div className="flex justify-center space-x-1 mb-6">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>
              
              {/* Student Info */}
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {testimonials[currentTestimonial].image}
                </div>
                <div className="text-left">
                  <h4 className="text-xl font-bold text-gray-800">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-600">
                    {testimonials[currentTestimonial].role} at {testimonials[currentTestimonial].company}
                  </p>
                  <div className="flex space-x-2 mt-2">
                    <a href={testimonials[currentTestimonial].linkedin} className="text-blue-600 hover:text-blue-800">
                      <FaLinkedin />
                    </a>
                    <a href={testimonials[currentTestimonial].github} className="text-gray-700 hover:text-gray-900">
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 text-gray-600 hover:text-primary-600"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 text-gray-600 hover:text-primary-600"
            >
              <FaChevronRight />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-primary-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* All Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group cursor-pointer"
              onClick={() => setCurrentTestimonial(index)}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-primary-600">{testimonial.company}</p>
                </div>
              </div>
              
              <div className="flex space-x-1 mb-3">
                {renderStars(testimonial.rating)}
              </div>
              
              <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                "{testimonial.text}"
              </p>
              
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-primary-600 text-sm font-medium">Click to read full review →</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Success Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-8">Join Our Success Community</h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-90">Happy Students</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">95%</div>
              <div className="text-sm opacity-90">Placement Rate</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-sm opacity-90">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">50+</div>
              <div className="text-sm opacity-90">Partner Companies</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.open('https://wa.me/919306470336?text=Hi! I want to join SkillStack Academy and become a success story too!', '_blank')}
              className="bg-white text-primary-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Start Your Journey
            </button>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
            >
              Get More Info
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
