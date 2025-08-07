import React from 'react'
import AboutHeroSection from '../components/about/AboutHeroSection'
import './Home.css' // Import for animation classes

const About = () => {
  return (
    <div className="about-page bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] min-h-screen text-white" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      <AboutHeroSection />
      {/* Future sections can be added here */}
    </div>
  )
}

export default About