import React from 'react'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaPhone, FaDirections, FaBus, FaCar, FaWalking } from 'react-icons/fa'

const Location = () => {
  const locationDetails = {
    address: "DRDA Jind, Above Balaji Dato Ka Hospital",
    city: "Jind, Haryana",
    pincode: "126102",
    phone: "9306470336",
    coordinates: {
      lat: 29.3159,
      lng: 76.3109
    }
  }

  const timings = [
    { day: "Monday - Friday", time: "9:00 AM - 9:00 PM" },
    { day: "Saturday", time: "9:00 AM - 6:00 PM" },
    { day: "Sunday", time: "10:00 AM - 4:00 PM" }
  ]

  const landmarks = [
    { name: "Balaji Dato Ka Hospital", distance: "Ground Floor", icon: "🏥" },
    { name: "Jind Bus Stand", distance: "2.5 km", icon: "🚌" },
    { name: "Jind Railway Station", distance: "3.2 km", icon: "🚂" },
    { name: "City Center", distance: "1.8 km", icon: "🏪" }
  ]

  const transportOptions = [
    {
      icon: FaBus,
      title: "Public Transport",
      description: "Regular bus services available from major cities",
      color: "text-blue-600"
    },
    {
      icon: FaCar,
      title: "By Car/Taxi",
      description: "Easy parking available, well-connected roads",
      color: "text-green-600"
    },
    {
      icon: FaWalking,
      title: "Walking Distance",
      description: "Accessible from main market area",
      color: "text-purple-600"
    }
  ]

  const handleGetDirections = () => {
    const { lat, lng } = locationDetails.coordinates
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`
    window.open(url, '_blank')
  }

  const handleCallNow = () => {
    window.open(`tel:${locationDetails.phone}`, '_self')
  }

  return (
    <section id="location" className="py-20 bg-gray-50">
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
            Visit Our <span className="text-gradient">Campus</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Located in the heart of Jind, our modern facility provides the perfect learning environment
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            {/* Google Maps Embed */}
            <div className="relative h-80 lg:h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.8234567890123!2d76.3109!3d29.3159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDE4JzU3LjIiTiA3NsKwMTgnMzkuMiJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SkillStack Academy Location"
              ></iframe>
              
              {/* Map Overlay */}
              <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-3">
                <div className="flex items-center space-x-2">
                  <FaMapMarkerAlt className="text-red-500" />
                  <span className="text-sm font-semibold text-gray-800">SkillStack Academy</span>
                </div>
              </div>
            </div>

            {/* Map Actions */}
            <div className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetDirections}
                  className="flex-1 flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  <FaDirections />
                  <span>Get Directions</span>
                </button>
                <button
                  onClick={handleCallNow}
                  className="flex-1 flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  <FaPhone />
                  <span>Call Now</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Location Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Address Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <FaMapMarkerAlt className="text-2xl text-primary-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Our Address</h3>
                  <div className="text-gray-600 space-y-1">
                    <p className="font-medium">{locationDetails.address}</p>
                    <p>{locationDetails.city}</p>
                    <p>PIN: {locationDetails.pincode}</p>
                  </div>
                </div>
              </div>

              {/* Landmarks */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800 mb-3">Nearby Landmarks</h4>
                {landmarks.map((landmark, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{landmark.icon}</span>
                      <span className="text-gray-700">{landmark.name}</span>
                    </div>
                    <span className="text-sm text-primary-600 font-medium">{landmark.distance}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timings Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center">
                  <FaClock className="text-2xl text-secondary-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Visit Timings</h3>
                  <p className="text-gray-600">We're open throughout the week for consultations</p>
                </div>
              </div>

              <div className="space-y-3">
                {timings.map((timing, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-800">{timing.day}</span>
                    <span className="text-secondary-600 font-semibold">{timing.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> For weekend visits, please call ahead to confirm availability.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Visit Our Campus Today!
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Experience our state-of-the-art facilities and meet our expert faculty
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.open('https://wa.me/919306470336?text=Hi! I would like to visit SkillStack Academy campus. Can you provide directions?', '_blank')}
              className="btn-primary"
            >
              Get Directions
            </button>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline"
            >
              Schedule Visit
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Location
