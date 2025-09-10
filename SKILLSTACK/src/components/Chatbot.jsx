import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaRobot, FaTimes, FaPaperPlane, FaUser, FaWhatsapp, FaPhone } from 'react-icons/fa'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm SkillBot, your virtual assistant. I'm here to help you with any questions about our Full Stack Development course. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const faqData = {
    'course duration': {
      response: "Our Full Stack Development course is 6 months long with comprehensive coverage of HTML, CSS, JavaScript, React, Node.js, MongoDB, and Git. We also include placement preparation and real project work.",
      quickActions: ['View Syllabus', 'Check Fees', 'Book Free Trial']
    },
    'fees': {
      response: "We offer flexible payment options for our course. Currently, we have a special early bird discount of 30% for new enrollments. For exact fee details, please contact us at 9306470336 or book a free consultation.",
      quickActions: ['Contact Now', 'Book Free Trial', 'Payment Options']
    },
    'placement': {
      response: "We have a 95% placement record! Our placement support includes resume building, interview preparation, mock interviews, and direct referrals to 50+ partner companies including TCS, Infosys, Wipro, and more.",
      quickActions: ['View Success Stories', 'Partner Companies', 'Contact Placement Team']
    },
    'free trial': {
      response: "Yes! We offer a completely FREE trial class where you can experience our teaching methodology. No hidden charges, no commitments. Just quality education to help you make an informed decision.",
      quickActions: ['Book Free Trial', 'WhatsApp Now', 'Call Now']
    },
    'instructor': {
      response: "Your instructor will be Nitin Deswal - BTech CSE, Full Stack Developer with 5+ years of experience at Masai School. He specializes in MERN stack and has mentored 500+ successful developers.",
      quickActions: ['View Instructor Profile', 'Student Reviews', 'Teaching Methodology']
    },
    'batch timings': {
      response: "We offer flexible batch timings: Morning (9 AM - 12 PM), Evening (6 PM - 9 PM), and Weekend batches (Sat-Sun 10 AM - 4 PM). All batches are live and interactive with maximum 15 students per batch.",
      quickActions: ['Check Availability', 'Book Seat', 'Contact for Custom Timing']
    },
    'location': {
      response: "We're located at DRDA Jind, Above Balaji Dato Ka Hospital. We also offer online classes for students who prefer remote learning. Both options provide the same quality education.",
      quickActions: ['Get Directions', 'Online Classes Info', 'Visit Campus']
    },
    'projects': {
      response: "You'll build 15+ real-world projects including E-commerce website, Social media app, Task management system, Weather app, Chat application, and more. All projects use modern tech stack and industry best practices.",
      quickActions: ['View Project Portfolio', 'Live Project Demo', 'GitHub Repository']
    }
  }

  const quickReplies = [
    'Course Duration?',
    'Fees & Payment?',
    'Free Trial Available?',
    'Placement Support?',
    'Batch Timings?',
    'Location & Address?',
    'About Instructor?',
    'Real Projects?'
  ]

  const findBestMatch = (userMessage) => {
    const message = userMessage.toLowerCase()
    
    for (const [key, data] of Object.entries(faqData)) {
      if (message.includes(key) || 
          (key === 'fees' && (message.includes('cost') || message.includes('price') || message.includes('payment'))) ||
          (key === 'placement' && (message.includes('job') || message.includes('career'))) ||
          (key === 'instructor' && (message.includes('teacher') || message.includes('mentor'))) ||
          (key === 'batch timings' && (message.includes('time') || message.includes('schedule'))) ||
          (key === 'location' && (message.includes('address') || message.includes('where'))) ||
          (key === 'projects' && (message.includes('project') || message.includes('portfolio')))) {
        return data
      }
    }
    
    return {
      response: "I'd be happy to help you with that! For detailed information, I recommend speaking with our admission counselor. You can call us at 9306470336 or book a free consultation. Is there anything specific about our Full Stack Development course you'd like to know?",
      quickActions: ['Call Now', 'WhatsApp', 'Book Free Trial']
    }
  }

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI processing time
    setTimeout(() => {
      const botResponse = findBestMatch(inputMessage)
      const botMessage = {
        id: messages.length + 2,
        text: botResponse.response,
        sender: 'bot',
        timestamp: new Date(),
        quickActions: botResponse.quickActions
      }
      
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleQuickReply = (reply) => {
    setInputMessage(reply)
    setTimeout(() => handleSendMessage(), 100)
  }

  const handleQuickAction = (action) => {
    switch (action) {
      case 'Book Free Trial':
      case 'WhatsApp Now':
      case 'WhatsApp':
        window.open('https://wa.me/919306470336?text=Hi! I want to book a FREE trial class for Full Stack Development Course', '_blank')
        break
      case 'Call Now':
      case 'Contact Now':
        window.open('tel:9306470336', '_self')
        break
      case 'View Syllabus':
        document.getElementById('syllabus').scrollIntoView({ behavior: 'smooth' })
        setIsOpen(false)
        break
      case 'View Success Stories':
      case 'Student Reviews':
        document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' })
        setIsOpen(false)
        break
      case 'Get Directions':
      case 'Visit Campus':
        document.getElementById('location').scrollIntoView({ behavior: 'smooth' })
        setIsOpen(false)
        break
      default:
        window.open('https://wa.me/919306470336?text=Hi! I need more information about ' + action, '_blank')
    }
  }

  return (
    <>
      {/* Chatbot Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300"
      >
        {isOpen ? <FaTimes size={24} /> : <FaRobot size={24} />}
        
        {/* Notification Badge */}
        {!isOpen && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center"
          >
            AI
          </motion.div>
        )}
      </motion.button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-2rem)] h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <FaRobot className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold">SkillBot</h3>
                  <p className="text-xs opacity-90">AI Assistant • Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <FaTimes />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className={`p-3 rounded-2xl ${
                      message.sender === 'user' 
                        ? 'bg-primary-600 text-white rounded-br-md' 
                        : 'bg-white text-gray-800 rounded-bl-md shadow-sm border'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                    
                    {/* Quick Actions */}
                    {message.quickActions && (
                      <div className="mt-2 space-y-1">
                        {message.quickActions.map((action, index) => (
                          <button
                            key={index}
                            onClick={() => handleQuickAction(action)}
                            className="block w-full text-left text-xs bg-primary-50 hover:bg-primary-100 text-primary-700 px-3 py-2 rounded-lg transition-colors"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    )}
                    
                    <p className="text-xs text-gray-500 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    message.sender === 'user' 
                      ? 'bg-primary-600 text-white order-1 ml-2' 
                      : 'bg-secondary-600 text-white order-2 mr-2'
                  }`}>
                    {message.sender === 'user' ? <FaUser /> : <FaRobot />}
                  </div>
                </motion.div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white p-3 rounded-2xl rounded-bl-md shadow-sm border">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="p-3 bg-white border-t">
                <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickReplies.slice(0, 4).map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-white border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary-600"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white p-2 rounded-full transition-colors"
                >
                  <FaPaperPlane size={14} />
                </button>
              </div>
              
              {/* Contact Options */}
              <div className="flex justify-center space-x-4 mt-3 pt-3 border-t border-gray-100">
                <button
                  onClick={() => window.open('https://wa.me/919306470336', '_blank')}
                  className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-xs"
                >
                  <FaWhatsapp />
                  <span>WhatsApp</span>
                </button>
                <button
                  onClick={() => window.open('tel:9306470336', '_self')}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-xs"
                >
                  <FaPhone />
                  <span>Call Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Chatbot
