import React, { Suspense, useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import AnimatedBackground from '../AnimatedBackground';

const ContactHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToForm = () => {
    const formElement = document.querySelector('#contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] text-white overflow-hidden" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 opacity-80">
        <AnimatedBackground />
      </div>

      {/* Dynamic Gradient Overlay */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(139, 92, 246, 0.15) 0%, rgba(99, 102, 241, 0.1) 25%, transparent 50%)`
        }}
      />

      {/* Floating Orbs */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-violet-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" 
             style={{ animationDelay: '0s', animationDuration: '4s' }} />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse" 
             style={{ animationDelay: '2s', animationDuration: '6s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-pink-500/15 to-violet-500/15 rounded-full blur-3xl animate-pulse" 
             style={{ animationDelay: '1s', animationDuration: '5s' }} />
      </div>

      {/* Animated Border Effect */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent h-px top-0 animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent w-px left-0 animate-pulse" 
             style={{ animationDelay: '0.5s' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent h-px bottom-0 animate-pulse" 
             style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent w-px right-0 animate-pulse" 
             style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 text-center relative z-40 flex flex-col justify-center h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Main Title with enhanced animation */}
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-black mb-6 text-white relative">
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Contact Us
              </span>
            </h1>
          </div>

          {/* Subtitle with stagger animation */}
          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto mb-12 leading-relaxed">
              Connect with ACM-W UPES for collaborations, opportunities, or just to say hello. 
              <span className="text-violet-300 font-semibold"> Every conversation matters!</span>
            </p>
          </div>

          {/* CTA Button with enhanced design */}
          <div className={`flex justify-center transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <button 
              onClick={scrollToForm}
              className="group relative overflow-hidden px-10 py-4 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 rounded-full shadow-2xl text-lg font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-violet-500/25 focus:outline-none focus:ring-4 focus:ring-violet-500/50"
            >
              {/* Button shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              <span className="relative z-10 flex items-center">
                <Send className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                Let's Connect
              </span>
              
              {/* Pulsing border */}
              <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-pulse" />
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="flex flex-col items-center animate-bounce">
              <div className="w-6 h-10 border-2 border-violet-400 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-violet-400 rounded-full mt-2 animate-pulse" />
              </div>
              <span className="text-xs text-violet-300 mt-2">Scroll</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;