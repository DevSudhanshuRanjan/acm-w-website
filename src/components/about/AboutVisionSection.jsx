import { useState, useEffect, useRef, useMemo } from 'react';
import { createOptimizedObserver, getDevicePerformance } from '../../utils/scrollOptimization';

// Floating vision icons component
const VisionIcon = ({ icon, delay, position, color, isVisible }) => {
  const { isMobile, isLowEnd } = getDevicePerformance();
  
  if (isLowEnd) return null;

  const colors = {
    violet: 'text-violet-400/30',
    cyan: 'text-cyan-400/30'
  };

  return (
    <div 
      className={`absolute text-2xl md:text-3xl transition-all duration-500 will-change-transform ${colors[color]} ${
        isVisible ? 'animate-float-gentle' : ''
      }`}
      style={{ 
        ...position,
        animationDelay: `${delay}ms`,
        animationDuration: isMobile ? '4s' : '6s',
        transform: 'translate3d(0, 0, 0)'
      }}
    >
      {icon}
    </div>
  );
};

// Animated background elements
const VisionBackground = () => {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);
  const { isLowEnd } = getDevicePerformance();

  useEffect(() => {
    if (isLowEnd) return;
    
    const observer = createOptimizedObserver(
      (entry) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [isLowEnd]);

  const visionElements = useMemo(() => [
    '✨', '🚀', '💡', '🌟', '⚡', '🎯', '💎', '🔮'
  ], []);

  if (isLowEnd) return null;

  return (
    <div ref={observerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {visionElements.map((element, index) => (
        <VisionIcon
          key={index}
          icon={element}
          delay={index * 200}
          position={{
            top: `${10 + (index * 12)}%`,
            left: `${5 + (index * 13) % 85}%`
          }}
          color={['violet', 'cyan'][index % 2]}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
};

// Vision card component
const VisionCard = ({ icon, title, description, colorScheme, delay }) => {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = createOptimizedObserver(
      (entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const colorMap = {
    violet: {
      bg: 'from-violet-900/20 to-indigo-900/20',
      border: 'border-violet-500/30',
      hover: 'from-violet-600/20 to-indigo-600/20',
      gradient: 'from-violet-500 to-indigo-500',
      text: 'text-violet-300',
      glow: 'shadow-violet-500/25'
    },
    cyan: {
      bg: 'from-cyan-900/20 to-blue-900/20',
      border: 'border-cyan-500/30',
      hover: 'from-cyan-600/20 to-blue-600/20',
      gradient: 'from-cyan-500 to-blue-500',
      text: 'text-cyan-300',
      glow: 'shadow-cyan-500/25'
    }
  };

  const colors = colorMap[colorScheme];

  return (
    <div 
      ref={observerRef}
      className={`group relative overflow-hidden bg-gradient-to-br ${colors.bg} backdrop-blur-md border ${colors.border} rounded-2xl p-6 md:p-8 transform transition-all duration-700 will-change-transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95'
      } hover:scale-105 hover:-translate-y-2 hover:${colors.glow}`}
      style={{ transform: 'translate3d(0, 0, 0)' }}
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:${colors.hover} transition-all duration-500 rounded-2xl`}></div>
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500 will-change-transform" style={{ transform: 'translate3d(0, 0, 0)' }}></div>

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r ${colors.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-lg will-change-transform`} style={{ transform: 'translate3d(0, 0, 0)' }}>
          <span className="text-white text-2xl md:text-3xl">{icon}</span>
        </div>

        {/* Content */}
        <h3 className={`text-xl md:text-2xl font-bold text-white group-hover:${colors.text} transition-colors duration-300 mb-4`}>
          {title}
        </h3>
        <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed text-sm md:text-base">
          {description}
        </p>
      </div>

      {/* Shimmer effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 will-change-transform" style={{ transform: 'translate3d(0, 0, 0)' }}></div>
      </div>
    </div>
  );
};

const AboutVisionSection = () => {
  const visionItems = [
    {
      icon: '🎯',
      title: 'Empowerment',
      description: 'Creating an inclusive environment where women can thrive in technology fields, breaking barriers and building confidence.',
      colorScheme: 'violet',
      delay: 0
    },
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'Fostering creativity and cutting-edge thinking to solve real-world problems with technological solutions.',
      colorScheme: 'cyan',
      delay: 200
    },
    {
      icon: '🌟',
      title: 'Leadership',
      description: 'Nurturing the next generation of women leaders in computing through mentorship and guidance.',
      colorScheme: 'violet',
      delay: 400
    }
  ];

  return (
    <section className="vision-section w-full relative text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1b2a] via-[#1a0033] to-[#000000] z-[-1]" />

      {/* Animated background elements */}
      <VisionBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-violet-400 via-cyan-500 to-violet-400 bg-clip-text text-transparent mb-6">
            OUR VISION
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Building a future where technology is shaped by diverse minds and inclusive innovation
          </p>
        </div>

        {/* Vision Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {visionItems.map((item, index) => (
            <VisionCard key={index} {...item} />
          ))}
        </div>

        {/* Additional Vision Statement */}
        <div className="mt-16 md:mt-20 text-center">
          <div className="bg-gradient-to-br from-violet-600/10 to-cyan-600/10 backdrop-blur-md border border-violet-400/20 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Transforming Tomorrow, Today
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              We envision a world where gender equality in technology is not just an aspiration but a reality. 
              Through our initiatives, we aim to create pathways for women to excel in STEM fields, 
              foster innovation, and lead the digital transformation of tomorrow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVisionSection;
