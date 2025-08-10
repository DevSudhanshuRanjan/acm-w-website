import { useState, useEffect, useRef, useMemo } from 'react';
import { createOptimizedObserver, getDevicePerformance } from '../../utils/scrollOptimization';

// Values data
const coreValues = [
  {
    icon: '💡',
    title: 'Innovation',
    description: 'Encouraging creative thinking and cutting-edge solutions to real-world problems through technology.',
    colorScheme: 'violet',
    features: ['Creative Problem Solving', 'Emerging Tech Adoption', 'Research & Development']
  },
  {
    icon: '🤝',
    title: 'Collaboration',
    description: 'Building strong communities through teamwork, shared knowledge, and collective growth.',
    colorScheme: 'cyan',
    features: ['Team Building', 'Knowledge Sharing', 'Peer Mentorship']
  },
  {
    icon: '🏆',
    title: 'Excellence',
    description: 'Striving for the highest standards in everything we do and achieve, maintaining quality in all endeavors.',
    colorScheme: 'violet',
    features: ['Quality Standards', 'Continuous Improvement', 'Best Practices']
  },
  {
    icon: '🌟',
    title: 'Empowerment',
    description: 'Creating opportunities for women to thrive in technology fields and become confident leaders.',
    colorScheme: 'cyan',
    features: ['Leadership Development', 'Skill Building', 'Confidence Building']
  },
  {
    icon: '🎯',
    title: 'Impact',
    description: 'Making meaningful contributions to society through technology and community service initiatives.',
    colorScheme: 'violet',
    features: ['Social Responsibility', 'Community Service', 'Sustainable Solutions']
  },
  {
    icon: '🔮',
    title: 'Vision',
    description: 'Looking ahead to shape the future of technology with diverse perspectives and inclusive innovation.',
    colorScheme: 'cyan',
    features: ['Future Thinking', 'Strategic Planning', 'Inclusive Design']
  }
];

// Floating values icons
const ValueIcon = ({ icon, delay, position, color, isVisible }) => {
  const { isMobile, isLowEnd } = getDevicePerformance();
  
  if (isLowEnd) return null;

  const colors = {
    violet: 'text-violet-400/25',
    cyan: 'text-cyan-400/25'
  };

  return (
    <div 
      className={`absolute text-xl md:text-2xl transition-all duration-500 will-change-transform ${colors[color]} ${
        isVisible ? 'animate-float-gentle' : ''
      }`}
      style={{ 
        ...position,
        animationDelay: `${delay}ms`,
        animationDuration: isMobile ? '5s' : '7s',
        transform: 'translate3d(0, 0, 0)'
      }}
    >
      {icon}
    </div>
  );
};

// Animated background elements
const ValuesBackground = () => {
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

  const valueElements = useMemo(() => [
    '⭐', '💎', '🚀', '🌈', '⚡', '🔥', '✨', '🎨'
  ], []);

  if (isLowEnd) return null;

  return (
    <div ref={observerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {valueElements.map((element, index) => (
        <ValueIcon
          key={index}
          icon={element}
          delay={index * 250}
          position={{
            top: `${10 + (index * 12)}%`,
            left: `${7 + (index * 13) % 80}%`
          }}
          color={['violet', 'cyan'][index % 2]}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
};

// Value card component
const ValueCard = ({ value, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = createOptimizedObserver(
      (entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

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

  const colors = colorMap[value.colorScheme] || colorMap.violet; // Fallback to violet if colorScheme is undefined

  return (
    <div 
      ref={observerRef}
      className={`group relative overflow-hidden bg-gradient-to-br ${colors.bg} backdrop-blur-md border ${colors.border} rounded-3xl p-6 md:p-8 transform transition-all duration-700 will-change-transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95'
      } hover:scale-105 hover:-translate-y-3 hover:${colors.glow}`}
      style={{ transform: 'translate3d(0, 0, 0)' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:${colors.hover} transition-all duration-500 rounded-3xl`}></div>
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-violet-500/15 to-cyan-500/15 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500 will-change-transform" style={{ transform: 'translate3d(0, 0, 0)' }}></div>

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r ${colors.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg will-change-transform`} style={{ transform: 'translate3d(0, 0, 0)' }}>
          <span className="text-white text-3xl md:text-4xl">{value.icon}</span>
        </div>

        {/* Title */}
        <h3 className={`text-2xl md:text-3xl font-bold text-white group-hover:${colors.text} transition-colors duration-300 mb-4`}>
          {value.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed mb-6 text-sm md:text-base">
          {value.description}
        </p>

        {/* Features */}
        <div className={`space-y-2 transition-all duration-500 ${
          isHovered ? 'opacity-100 max-h-40' : 'opacity-0 max-h-0'
        } overflow-hidden`}>
          {value.features.map((feature, featureIndex) => (
            <div 
              key={featureIndex}
              className={`flex items-center text-sm transition-all duration-300 ${
                isHovered ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: `${featureIndex * 100}ms` }}
            >
              <div className={`w-2 h-2 bg-gradient-to-r ${colors.gradient} rounded-full mr-2 flex-shrink-0`}></div>
              <span className="text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Shimmer effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 will-change-transform rounded-3xl" style={{ transform: 'translate3d(0, 0, 0)' }}></div>
      </div>
    </div>
  );
};

// Core principles section
const CorePrinciples = () => {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = createOptimizedObserver(
      (entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const principles = [
    {
      title: 'Inclusivity First',
      description: 'Creating welcoming spaces for all backgrounds and experiences',
      icon: '🌈'
    },
    {
      title: 'Continuous Learning',
      description: 'Embracing growth mindset and lifelong skill development',
      icon: '📚'
    },
    {
      title: 'Ethical Technology',
      description: 'Developing technology that benefits humanity and society',
      icon: '⚖️'
    },
    {
      title: 'Global Impact',
      description: 'Thinking beyond boundaries to create worldwide positive change',
      icon: '🌍'
    }
  ];

  return (
    <div 
      ref={observerRef}
      className={`mt-16 md:mt-20 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="bg-gradient-to-br from-violet-600/10 to-cyan-600/10 backdrop-blur-md border border-violet-400/20 rounded-3xl p-8 md:p-12">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-white mb-8 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
          Our Core Principles
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((principle, index) => (
            <div 
              key={index}
              className={`text-center space-y-4 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="text-4xl mb-2">{principle.icon}</div>
              <h4 className="text-lg font-semibold text-white mb-2">
                {principle.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AboutValuesSection = () => {
  return (
    <section className="values-section w-full relative text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1b2a] via-[#000000] to-[#1a0033] z-[-1]" />

      {/* Animated background elements */}
      <ValuesBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-violet-400 via-cyan-500 to-violet-400 bg-clip-text text-transparent mb-6">
            OUR VALUES
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            The fundamental beliefs that guide our mission and shape our community
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {coreValues.map((value, index) => (
            <ValueCard key={index} value={value} index={index} />
          ))}
        </div>

        {/* Core Principles */}
        <CorePrinciples />
      </div>
    </section>
  );
};

export default AboutValuesSection;
