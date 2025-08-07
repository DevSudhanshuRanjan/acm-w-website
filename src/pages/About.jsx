import React from 'react'
import AboutHeroSection from '../components/about/AboutHeroSection'
import './Home.css' // Import for animation classes

const About = () => {
  return (
    <div className="about-page">
      <AboutHeroSection />
      {/* Future sections can be added here */}
    </div>
  )
}

export default About