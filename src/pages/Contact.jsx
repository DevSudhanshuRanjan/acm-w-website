import React, { useEffect, useState } from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactForm from '../components/contact/ContactForm';
import ContactInfoCard from '../components/contact/ContactInfoCard';
import ContactLocationCard from '../components/contact/ContactLocationCard';
import ContactMap from '../components/contact/ContactMap';
import { Mail } from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] text-white relative overflow-hidden" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      {/* Hero Section */}
      <ContactHero />

      {/* Main Content Section */}
      <div className="relative z-40 container mx-auto px-4 py-16 md:py-24">
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            We're here to help and answer any questions you might have. 
            We look forward to hearing from you!
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">
          {/* Contact Form Section */}
          <div className="relative z-40 order-2 lg:order-1">
            <ContactForm />
          </div>
          
          {/* Contact Info & Map Section */}
          <div className="space-y-8 relative z-40 order-1 lg:order-2">
            {/* Contact Information Cards */}
            <div className="space-y-6">
              <ContactInfoCard 
                icon={Mail} 
                title="Email Us" 
                href="mailto:info.upesacm@gmail.com"
              >
                info.upesacm@gmail.com
              </ContactInfoCard>
              
              <ContactLocationCard />
            </div>
            
            {/* Map Section */}
            <ContactMap />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
