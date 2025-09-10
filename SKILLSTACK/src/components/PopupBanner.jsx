import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaFire, FaClock, FaUsers, FaGift, FaWhatsapp, FaPhone } from 'react-icons/fa'

const PopupBanner = ({ onClose }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  })

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else {
          // Reset timer when it reaches 0
          return { hours: 23, minutes: 59, seconds: 59 }
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleWhatsAppClick = () => {
    const message = "Hi! I'm interested in the Full Stack Development course. I saw the limited time offer on your website. Can you provide more details?"
    const whatsappUrl = `https://wa.me/919306470336?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    onClose()
  }

  const handleCallClick = () => {
    window.location.href = 'tel:9306470336'
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-xl shadow-2xl max-w-sm w-full relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-2 right-2 w-8 h-8 bg-white/90 hover:bg-white text-gray-600 hover:text-gray-800 transition-all duration-200 z-50 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl"
          >
            <FaTimes className="text-sm" />
          </button>

          {/* Header with Fire Animation */}
          <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 text-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20"></div>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative z-10"
            >
              <FaFire className="text-2xl mx-auto mb-1" />
              <h2 className="text-lg font-bold mb-1"> LIMITED OFFER!</h2>
              <p className="text-xs opacity-90">Only 5 Seats Left</p>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Countdown Timer */}
            <div className="bg-gray-900 text-white rounded-lg p-3 mb-4 text-center">
              <div className="flex items-center justify-center mb-1">
                <FaClock className="text-yellow-400 mr-1 text-sm" />
                <span className="text-xs font-semibold">Offer Expires In:</span>
              </div>
              <div className="flex justify-center space-x-3">
                <div className="text-center">
                  <div className="text-lg font-bold text-red-400">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-xs text-gray-400">Hours</div>
                </div>
                <div className="text-lg font-bold text-white">:</div>
                <div className="text-center">
                  <div className="text-lg font-bold text-red-400">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-xs text-gray-400">Minutes</div>
                </div>
                <div className="text-lg font-bold text-white">:</div>
                <div className="text-center">
                  <div className="text-lg font-bold text-red-400">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-xs text-gray-400">Seconds</div>
                </div>
              </div>
            </div>

            {/* Offer Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg border border-green-200">
                <FaGift className="text-green-600 text-sm" />
                <div>
                  <div className="font-semibold text-green-800 text-sm">50% OFF Course Fee</div>
                  <div className="text-xs text-green-600">Save ₹25,000</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
                <FaUsers className="text-blue-600 text-sm" />
                <div>
                  <div className="font-semibold text-blue-800 text-sm">FREE Mentorship</div>
                  <div className="text-xs text-blue-600">1-on-1 guidance</div>
                </div>
              </div>
            </div>

            {/* Urgency Message */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <div className="flex items-center space-x-2 mb-1">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                </motion.div>
                <span className="font-semibold text-red-800 text-sm">URGENT: Only 5 Seats!</span>
              </div>
              <p className="text-xs text-red-600">
                Don't miss out! Secure your spot now.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 text-sm"
              >
                <FaWhatsapp className="text-lg" />
                <span>Enroll via WhatsApp</span>
              </button>

              <button
                onClick={handleCallClick}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 text-sm"
              >
                <FaPhone className="text-sm" />
                <span>Call: +91 9306470336</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-3 text-center">
              <div className="flex justify-center items-center space-x-3 text-xs text-gray-600">
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-400">⭐</span>
                  <span>4.9/5</span>
                </div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div>500+ Students</div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div>95% Placement</div>
              </div>
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white text-center py-2">
            <p className="text-xs font-semibold">
              Start Your Tech Career Today!
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default PopupBanner
