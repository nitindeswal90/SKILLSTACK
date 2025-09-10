import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaDownload, FaChevronDown, FaChevronUp, FaCode, FaServer, FaTools } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss } from 'react-icons/si'
import jsPDF from 'jspdf'

const Syllabus = () => {
  const [expandedModule, setExpandedModule] = useState(null)

  const syllabusData = [
    {
      id: 1,
      title: "HTML (HyperText Markup Language)",
      icon: FaHtml5,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      duration: "2 Weeks",
      description: "Fundamentals of Web Development",
      topics: [
        "Introduction to HTML & Web Structure",
        "HTML Boilerplate & Document Structure",
        "Elements, Attributes & Tags",
        "Headings, Paragraphs, Lists (Ordered, Unordered, Definition)",
        "Links, Images, and Multimedia (Audio, Video, iframe)",
        "Forms (Input types, Labels, Select, Textarea, Buttons)",
        "Semantic HTML (header, nav, section, article, footer, aside)",
        "Tables (thead, tbody, colspan, rowspan)",
        "HTML5 Features (Canvas, Audio/Video controls, Geolocation, LocalStorage, SessionStorage)",
        "Accessibility & Best Practices"
      ]
    },
    {
      id: 2,
      title: "CSS (Cascading Style Sheets)",
      icon: FaCss3Alt,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      duration: "3 Weeks",
      description: "Styling for Modern Web Design",
      topics: [
        "CSS Basics: Selectors, Colors, Units, Fonts",
        "Box Model, Margins, Padding, Borders",
        "Display, Position, Float, Clear",
        "Flexbox (Alignment, Justify, Order, Wrapping)",
        "CSS Grid (Columns, Rows, Grid Template, Responsive Layouts)",
        "Pseudo-classes & Pseudo-elements",
        "Backgrounds (Gradients, Images, Blend modes)",
        "CSS Transitions & Animations (Keyframes, Hover Effects)",
        "Media Queries & Responsive Design",
        "CSS Variables & Custom Properties",
        "Tailwind CSS Introduction (Utility-first CSS Framework)"
      ]
    },
    {
      id: 3,
      title: "JavaScript (Core Programming)",
      icon: FaJs,
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      duration: "6 Weeks",
      description: "Brain of the Web",
      topics: [
        "Introduction: Variables, Data Types, Operators",
        "Loops & Conditionals",
        "Functions (Regular, Arrow, Callback, Higher-order)",
        "Arrays & Objects (Methods, Iteration, Destructuring)",
        "String & Number Methods",
        "Date & Math Object",
        "DOM Manipulation (Selectors, Events, Styles, Classes)",
        "Event Listeners & Event Bubbling",
        "Form Validation (with RegEx)",
        "ES6+ Concepts: let/const, Template Literals, Default Params",
        "Spread & Rest Operator",
        "Modules (import/export)",
        "Async JS: setTimeout, setInterval",
        "Promises, Async/Await",
        "Fetch API & JSON Handling",
        "Error Handling & Debugging"
      ]
    },
    {
      id: 4,
      title: "React.js (Frontend Framework)",
      icon: FaReact,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      duration: "6 Weeks",
      description: "Build Interactive User Interfaces",
      topics: [
        "React Introduction & Environment Setup (Vite/CRA)",
        "JSX Syntax & Rules",
        "Components (Functional & Class)",
        "Props & State Management",
        "useState, useEffect Hooks",
        "Event Handling & Form Handling in React",
        "Conditional Rendering & Lists",
        "useContext & Context API",
        "React Router (Navigation, Dynamic Routing)",
        "Custom Hooks",
        "State Management with Redux/Redux Toolkit",
        "API Integration with Axios/Fetch",
        "Performance Optimization (useMemo, useCallback)",
        "Error Boundaries",
        "Deploy React App (Netlify/Vercel)"
      ]
    },
    {
      id: 5,
      title: "Node.js & Express.js (Backend Development)",
      icon: FaNodeJs,
      color: "text-green-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      duration: "4 Weeks",
      description: "Powering the Server Side",
      topics: [
        "Introduction to Node.js",
        "NPM (Node Package Manager) Basics",
        "Creating a Simple Server with Node.js",
        "File System Module (Read/Write/Update/Delete)",
        "Events & Streams",
        "Introduction to Express.js",
        "Routing (GET, POST, PUT, DELETE)",
        "Middleware (Custom & Built-in)",
        "Handling Forms & JSON Data",
        "REST API Development",
        "Authentication (JWT, bcrypt)",
        "Error Handling in Express",
        "File Uploads (Multer)",
        "Connecting Node with MongoDB"
      ]
    },
    {
      id: 6,
      title: "MongoDB (Database)",
      icon: SiMongodb,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      duration: "3 Weeks",
      description: "Store & Manage Data",
      topics: [
        "Introduction to NoSQL Databases",
        "MongoDB Basics (Documents, Collections)",
        "Data Types in MongoDB",
        "CRUD Operations (Create, Read, Update, Delete)",
        "Query Operators ($in, $and, $or, $regex)",
        "Aggregation Pipeline",
        "Indexing for Performance",
        "Mongoose ORM (Schemas, Models, Validation)",
        "Relationships (One-to-One, One-to-Many, Many-to-Many)",
        "Real-world Database Design",
        "Deploy MongoDB Atlas"
      ]
    },
    {
      id: 7,
      title: "Git & GitHub (Version Control)",
      icon: FaGitAlt,
      color: "text-red-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      duration: "2 Weeks",
      description: "Work like Professionals",
      topics: [
        "Introduction to Git & Version Control",
        "Installing & Configuring Git",
        "Basic Commands (init, clone, add, commit, push, pull)",
        "Branching & Merging",
        "Handling Merge Conflicts",
        "GitHub Repositories (Public/Private)",
        "Forking & Pull Requests",
        "GitHub Issues & Project Boards",
        "Collaborative Development (Team Workflows)",
        "Deploying Projects via GitHub Pages"
      ]
    },
    {
      id: 8,
      title: "Extra Topics (Professional Skills)",
      icon: FaTools,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      duration: "2 Weeks",
      description: "Industry Ready Skills",
      topics: [
        "Hosting Websites (Netlify, Vercel, Firebase)",
        "Environment Variables & Security Practices",
        "API Documentation (Swagger/Postman)",
        "Agile & Scrum Methodologies (Basics for Teamwork)",
        "Resume Building for Developers",
        "Interview Preparation (DSA Basics & Common Questions)"
      ]
    }
  ]

  const toggleModule = (moduleId) => {
    setExpandedModule(expandedModule === moduleId ? null : moduleId)
  }

  const downloadSyllabus = () => {
    const pdf = new jsPDF()
    
    // Add watermark
    pdf.setFontSize(60)
    pdf.setTextColor(200, 200, 200)
    pdf.text('SkillStack Academy', 105, 150, { align: 'center', angle: 45 })
    
    // Reset color and add content
    pdf.setTextColor(0, 0, 0)
    pdf.setFontSize(20)
    pdf.text('SkillStack Academy', 20, 30)
    pdf.setFontSize(16)
    pdf.text('Full Stack Development Course Syllabus', 20, 45)
    
    let yPosition = 60
    
    syllabusData.forEach((module, index) => {
      if (yPosition > 250) {
        pdf.addPage()
        yPosition = 30
      }
      
      pdf.setFontSize(14)
      pdf.setFont(undefined, 'bold')
      pdf.text(`${index + 1}. ${module.title}`, 20, yPosition)
      yPosition += 10
      
      pdf.setFont(undefined, 'normal')
      pdf.setFontSize(10)
      pdf.text(`Duration: ${module.duration}`, 20, yPosition)
      yPosition += 8
      
      module.topics.forEach((topic) => {
        if (yPosition > 270) {
          pdf.addPage()
          yPosition = 30
        }
        pdf.text(`• ${topic}`, 25, yPosition)
        yPosition += 6
      })
      
      yPosition += 10
    })
    
    // Add footer
    const pageCount = pdf.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i)
      pdf.setFontSize(8)
      pdf.text('© 2024 SkillStack Academy - All Rights Reserved', 20, 285)
      pdf.text('Contact: 9306470336 | Location: DRDA Jind', 20, 292)
    }
    
    pdf.save('SkillStack-Academy-Full-Stack-Syllabus.pdf')
  }

  return (
    <section id="syllabus" className="py-20 bg-white">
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
            Course <span className="text-gradient">Syllabus</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive curriculum designed to make you industry-ready full stack developer
          </p>
          
          {/* Download Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={downloadSyllabus}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <FaDownload />
            <span>Download Full Syllabus (PDF)</span>
          </motion.button>
        </motion.div>

        {/* Course Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl">
            <FaCode className="text-4xl text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">6 Months</h3>
            <p className="text-gray-600">Complete Duration</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl">
            <FaServer className="text-4xl text-secondary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">8 Modules</h3>
            <p className="text-gray-600">Comprehensive Topics</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
            <FaTools className="text-4xl text-purple-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">50+ Projects</h3>
            <p className="text-gray-600">Hands-on Practice</p>
          </div>
        </motion.div>

        {/* Syllabus Modules */}
        <div className="space-y-6">
          {syllabusData.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`border-2 ${module.borderColor} rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              {/* Module Header */}
              <div
                className={`${module.bgColor} p-6 cursor-pointer`}
                onClick={() => toggleModule(module.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white rounded-lg shadow-md">
                      <module.icon className={`text-3xl ${module.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-800">
                        {module.title}
                      </h3>
                      <p className="text-gray-600 mt-1">{module.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm font-semibold text-primary-600 bg-white px-3 py-1 rounded-full">
                          {module.duration}
                        </span>
                        <span className="text-sm text-gray-500">
                          {module.topics.length} Topics
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-600">
                    {expandedModule === module.id ? (
                      <FaChevronUp className="text-2xl" />
                    ) : (
                      <FaChevronDown className="text-2xl" />
                    )}
                  </div>
                </div>
              </div>

              {/* Module Content */}
              {expandedModule === module.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-6 border-t border-gray-200"
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    {module.topics.map((topic, topicIndex) => (
                      <motion.div
                        key={topicIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: topicIndex * 0.05 }}
                        className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm leading-relaxed">{topic}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl text-white"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Master These Skills?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join our comprehensive program and become a job-ready full stack developer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-primary-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Enroll Now
            </button>
            <button
              onClick={() => window.open('https://wa.me/919306470336?text=Hi! I want to know more about the Full Stack Development Course syllabus', '_blank')}
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
            >
              Ask Questions
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Syllabus
