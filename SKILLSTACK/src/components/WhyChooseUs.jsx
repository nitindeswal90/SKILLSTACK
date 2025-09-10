import React from 'react'
import { motion } from 'framer-motion'
import { FaRocket, FaUserTie, FaProjectDiagram, FaHandshake, FaLightbulb, FaClock, FaCertificate, FaUsers, FaChartLine, FaGraduationCap } from 'react-icons/fa'

const WhyChooseUs = () => {
  const features = [
    {
      icon: FaRocket,
      title: "Free Trial Available",
      description: "Experience our teaching methodology with a completely free trial class before enrolling",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: FaUserTie,
      title: "Job-Oriented Training",
      description: "Curriculum designed with industry requirements in mind to make you job-ready from day one",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: FaProjectDiagram,
      title: "Real Projects",
      description: "Build 15+ real-world projects including e-commerce sites, social media apps, and more",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      icon: FaHandshake,
      title: "Placement Guidance",
      description: "Dedicated placement support with resume building, interview prep, and job referrals",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      icon: FaLightbulb,
      title: "Modern Teaching Methods",
      description: "Interactive learning with live coding sessions, pair programming, and project-based approach",
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200"
    },
    {
      icon: FaClock,
      title: "Flexible Timings",
      description: "Weekend and evening batches available for working professionals and students",
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    }
  ]

  const stats = [
    { icon: FaUsers, number: "500+", label: "Students Trained", color: "text-blue-600" },
    { icon: FaChartLine, number: "95%", label: "Placement Rate", color: "text-green-600" },
    { icon: FaCertificate, number: "100%", label: "Course Completion", color: "text-purple-600" },
    { icon: FaGraduationCap, number: "50+", label: "Companies Hiring", color: "text-orange-600" }
  ]

  const testimonialHighlights = [
    {
      text: "Best investment I made for my career",
      author: "Rahul Sharma",
      role: "Full Stack Developer at TCS"
    },
    {
      text: "Excellent teaching and placement support",
      author: "Priya Singh",
      role: "React Developer at Infosys"
    },
    {
      text: "From zero to hero in just 6 months",
      author: "Amit Kumar",
      role: "MERN Stack Developer at Wipro"
    }
  ]

  return (
    <section id="why-choose-us" className="py-20 bg-gray-50">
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
            Why Choose <span className="text-gradient">SkillStack Academy</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We don't just teach coding - we transform careers with our unique approach to full stack development education
          </p>
        </motion.div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`card border-2 ${feature.borderColor} hover:border-opacity-50 group`}
            >
              <div className={`${feature.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`text-3xl ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-20"
        >
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Track Record Speaks for Itself
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="mb-4">
                  <stat.icon className={`text-4xl ${stat.color} mx-auto mb-2`} />
                  <div className="text-3xl lg:text-4xl font-bold text-gray-800">{stat.number}</div>
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* What Makes Us Different */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-16 items-center mb-20"
        >
          {/* Left Content */}
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              What Makes Us Different?
            </h3>
            <div className="space-y-6">
              {[
                {
                  title: "Industry Expert Instructor",
                  description: "Learn from Nitin Deswal, a seasoned full stack developer with 5+ years at Masai School"
                },
                {
                  title: "Small Batch Size",
                  description: "Maximum 15 students per batch ensuring personalized attention and doubt clearing"
                },
                {
                  title: "Live Project Experience",
                  description: "Work on real client projects during the course to gain practical industry experience"
                },
                {
                  title: "Lifetime Support",
                  description: "Get continued support even after course completion for career guidance and technical queries"
                },
                {
                  title: "Modern Tech Stack",
                  description: "Learn the latest technologies that are in high demand in the current job market"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-3 h-3 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Content - Testimonial Highlights */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              What Our Students Say
            </h3>
            {testimonialHighlights.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-primary-600"
              >
                <p className="text-gray-700 italic mb-3">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-gray-800">{testimonial.author}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Special Offers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Special Launch Offer!</h3>
          <p className="text-xl mb-6 opacity-90">
            Enroll now and get these exclusive benefits
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold mb-2">FREE</div>
              <div className="text-sm">Trial Class</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold mb-2">30%</div>
              <div className="text-sm">Early Bird Discount</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold mb-2">100%</div>
              <div className="text-sm">Placement Support</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.open('https://wa.me/919306470336?text=Hi! I want to book my FREE TRIAL class for Full Stack Development Course', '_blank')}
              className="bg-white text-primary-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Book Free Trial
            </button>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
            >
              Enroll Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseUs
