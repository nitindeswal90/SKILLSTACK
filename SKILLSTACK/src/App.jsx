import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Syllabus from './components/Syllabus'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Chatbot from './components/Chatbot'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PopupBanner from './components/PopupBanner'

function App() {
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    // Show popup after 3 seconds
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Syllabus />
      <WhyChooseUs />
      <Testimonials />
      <Location />
      <Contact />
      <Footer />
      
      {/* Chatbot */}
      <Chatbot />
      {showPopup && <PopupBanner onClose={() => setShowPopup(false)} />}
    </div>
  )
}

export default App
