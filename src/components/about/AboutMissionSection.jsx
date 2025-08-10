import { useState, useEffect, useRef, useMemo } from 'react';
import { createOptimizedObserver, getDevicePerformance } from '../../utils/scrollOptimization';

// Mission data
const missionAreas = [
  {
    icon: '👩‍💻',
    title: 'Empowering Women in Te           <h3 className="text-2xl md:text-3xl font-bold text-center text-white mb-8 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">      <div className="bg-gradient-to-br from-violet-600/10 to-cyan-600/10 backdrop-blur-md border border-violet-400/20 rounded-3xl p-8 md:p-12">h',
    description: 'Creating an inclusive environment where women can thrive in technology fields, breaking barriers and building confidence through mentorship and support.',
    highlights: ['Mentorship Programs', 'Skill Development', 'Career Guidance', 'Networking Opportunities'],
    colorScheme: 'violet'
  },
  {
    icon: '🚀',
    title: 'Building Future Leaders',
    description: 'Nurturing the next generation of women leaders in computing through workshops, conferences, and leadership development programs.',
    highlights: ['Leadership Training', 'Public Speaking', 'Technical Workshops', 'Industry Exposure'],
    colorScheme: 'cyan'
  },
  {
    icon: '🌐',
    title: 'Bridging the Gender Gap',
    description: 'Working towards equality in STEM fields by providing opportunities, resources, and platforms for women to excel and innovate.',
    highlights: ['Equal Opportunities', 'Resource Access', 'Research Support', 'Innovation Platforms'],
    colorScheme: 'violet'
  }
];

// Impact statistics
const impactStats = [
  { number: '200+', label: 'Women Mentored', icon: '👥', color: 'violet' },
  { number: '50+', label: 'Technical Workshops', icon: '🛠️', color: 'cyan' },
  { number: '15+', label: 'Leadership Programs', icon: '🏆', color: 'violet' },
  { number: '80%', label: 'Career Success Rate', icon: '📈', color: 'cyan' }
];

// Floating mission icons
const MissionIcon = ({ icon, delay, position, color, isVisible }) => {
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
        animationDuration: isMobile ? '6s' : '8s',
        transform: 'translate3d(0, 0, 0)'
      }}
    >
      {icon}
    </div>
  );
};

// Animated background elements
const MissionBackground = () => {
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

  const missionElements = useMemo(() => [
    '💡', '⚡', '🌟', '🎯', '💎', '🔮', '🚀', '✨'
  ], []);

  if (isLowEnd) return null;

  return (
    <div ref={observerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {missionElements.map((element, index) => (
        <MissionIcon
          key={index}
          icon={element}
          delay={index * 300}
          position={{
            top: `${12 + (index * 11)}%`,
            left: `${8 + (index * 13) % 80}%`
          }}
          color={['violet', 'cyan'][index % 2]}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
};

// Mission area card
const MissionCard = ({ mission, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = createOptimizedObserver(
      (entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 200);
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

  const colors = colorMap[mission.colorScheme];

  return (
    <div 
      ref={observerRef}
      className={`group relative overflow-hidden bg-gradient-to-br ${colors.bg} backdrop-blur-md border ${colors.border} rounded-3xl p-6 md:p-8 transform transition-all duration-700 will-change-transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95'
      } hover:scale-105 hover:-translate-y-3 hover:${colors.glow}`}
      style={{ transform: 'translate3d(0, 0, 0)' }}
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:${colors.hover} transition-all duration-500 rounded-3xl`}></div>
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-violet-500/15 to-cyan-500/15 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500 will-change-transform" style={{ transform: 'translate3d(0, 0, 0)' }}></div>

      <div className="relative z-10">
        {/* Icon */}
        <div className={`w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r ${colors.gradient} rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-lg will-change-transform`} style={{ transform: 'translate3d(0, 0, 0)' }}>
          <span className="text-white text-3xl md:text-4xl">{mission.icon}</span>
        </div>

        {/* Title */}
        <h3 className={`text-2xl md:text-3xl font-bold text-white group-hover:${colors.text} transition-colors duration-300 mb-4`}>
          {mission.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed mb-6 text-sm md:text-base">
          {mission.description}
        </p>

        {/* Expand button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`flex items-center text-sm font-semibold ${colors.text} hover:text-white transition-colors duration-300 mb-4`}
        >
          <span className="mr-2">Key Highlights</span>
          <div className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
            ↓
          </div>
        </button>

        {/* Highlights */}
        <div className={`space-y-3 transition-all duration-500 overflow-hidden ${
          isExpanded ? 'opacity-100 max-h-60' : 'opacity-0 max-h-0'
        }`}>
          {mission.highlights.map((highlight, highlightIndex) => (
            <div 
              key={highlightIndex}
              className={`flex items-center text-sm transition-all duration-300 ${
                isExpanded ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: `${highlightIndex * 100}ms` }}
            >
              <div className={`w-2 h-2 bg-gradient-to-r ${colors.gradient} rounded-full mr-3 flex-shrink-0`}></div>
              <span className="text-gray-300">{highlight}</span>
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

// Impact statistics section
const ImpactSection = () => {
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

  const colorMap = {
    violet: 'from-violet-500 to-indigo-500',
    cyan: 'from-cyan-500 to-blue-500'
  };

  return (
    <div 
      ref={observerRef}
      className={`mt-16 md:mt-20 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 backdrop-blur-md border border-purple-400/20 rounded-3xl p-8 md:p-12">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-white mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Our Mission Impact
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {impactStats.map((stat, index) => (
            <div 
              key={index}
              className={`text-center space-y-4 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`w-16 h-16 mx-auto bg-gradient-to-r ${colorMap[stat.color]} rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg`}>
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Mission statement */}
        <div className="mt-12 text-center">
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            "Our mission extends beyond just technology – we're building a community that nurtures, supports, and empowers women to become the innovators and leaders of tomorrow's digital world."
          </p>
        </div>
      </div>
    </div>
  );
};

const AboutMissionSection = () => {
  return (
    <section className="mission-section w-full relative text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

      {/* Animated background elements */}
      <MissionBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-violet-400 via-cyan-500 to-violet-400 bg-clip-text text-transparent mb-6">
            OUR MISSION
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Empowering women in technology through education, mentorship, and inclusive innovation
          </p>
        </div>

        {/* Mission Areas Grid */}
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
          {missionAreas.map((mission, index) => (
            <MissionCard key={index} mission={mission} index={index} />
          ))}
        </div>

        {/* Impact Statistics */}
        <ImpactSection />
      </div>
    </section>
  );
};

export default AboutMissionSection;
