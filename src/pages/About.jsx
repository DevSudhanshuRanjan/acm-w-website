import React from 'react'
import AboutHeroSection from '../components/about/AboutHeroSection'
import './Home.css' // Import for animation classes

const About = () => {
  return (
    <div className="about-page bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] min-h-screen text-white" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      <AboutHeroSection />
      
      {/* Main About Content */}
      <div id="about-content" className="about-content py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Mission Section */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Our Mission
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-purple-300">Empowering Women in Tech</h3>
                <p className="text-gray-300 leading-relaxed">
                  We believe in creating an inclusive environment where women can thrive in technology fields. 
                  Our mission is to provide opportunities, mentorship, and resources that help bridge the gender gap in STEM.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-pink-300">Building Future Leaders</h3>
                <p className="text-gray-300 leading-relaxed">
                  Through workshops, conferences, and networking events, we nurture the next generation of 
                  women leaders in computing and technology, fostering innovation and excellence.
                </p>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Our Values
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-3">Innovation</h4>
                <p className="text-gray-300 text-sm">
                  Encouraging creative thinking and cutting-edge solutions to real-world problems.
                </p>
              </div>
              <div className="bg-gradient-to-br from-cyan-600/20 to-purple-600/20 backdrop-blur-md border border-cyan-400/30 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-3">Collaboration</h4>
                <p className="text-gray-300 text-sm">
                  Building strong communities through teamwork and shared knowledge.
                </p>
              </div>
              <div className="bg-gradient-to-br from-pink-600/20 to-purple-600/20 backdrop-blur-md border border-pink-400/30 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-3">Excellence</h4>
                <p className="text-gray-300 text-sm">
                  Striving for the highest standards in everything we do and achieve.
                </p>
              </div>
            </div>
          </section>

          {/* History Section */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Our Journey
            </h2>
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 backdrop-blur-md border border-purple-400/20 rounded-2xl p-8">
              <div className="space-y-6">
                <p className="text-gray-300 leading-relaxed text-lg">
                  UPES ACM-W Student Chapter was established with a vision to create a supportive community 
                  for women in computing. Since our inception, we have been dedicated to promoting diversity 
                  and inclusion in the field of technology.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Founded 5 years after UPES ACM, our chapter has grown to become a vibrant community that 
                  organizes workshops, technical talks, coding competitions, and professional development 
                  sessions. We have successfully mentored hundreds of students and continue to make a 
                  significant impact in the tech community.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Our achievements include hosting successful technical events, establishing industry 
                  partnerships, and creating pathways for our members to excel in their chosen fields. 
                  We remain committed to our founding principles while continuously evolving to meet 
                  the changing needs of our community.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About