import { useState, useEffect, useRef, useMemo } from 'react';
import { createOptimizedObserver, getDevicePerformance } from '../../utils/scrollOptimization';

// Timeline data
const journeyTimeline = [
  {
    year: '2018',
    title: 'Foundation',
    description: 'UPES ACM-W Student Chapter was established with a vision to empower women in technology, 5 years after UPES ACM.',
    milestone: 'Chapter Established',
    color: 'violet',
    icon: '🌱'
  },
  {
    year: '2019',
    title: 'First Initiatives',
    description: 'Launched our first technical workshops and coding bootcamps, focusing on building core programming skills.',
    milestone: 'Programs Launched',
    color: 'cyan',
    icon: '🚀'
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Adapted to virtual events during the pandemic, reaching a wider audience and maintaining community engagement.',
    milestone: 'Virtual Events',
    color: 'violet',
    icon: '💻'
  },
  {
    year: '2021',
    title: 'Community Growth',
    description: 'Expanded our member base significantly and established key industry partnerships for mentorship programs.',
    milestone: 'Partnership Network',
    color: 'cyan',
    icon: '🤝'
  },
  {
    year: '2022',
    title: 'Innovation Hub',
    description: 'Became a recognized innovation hub, hosting major tech events and competitions that attracted national attention.',
    milestone: 'Recognition Achieved',
    color: 'violet',
    icon: '🏆'
  },
  {
    year: '2023',
    title: 'Leadership Excellence',
    description: 'Our members started leading major tech initiatives across the university and industry, showcasing our impact.',
    milestone: 'Leadership Impact',
    color: 'cyan',
    icon: '⭐'
  },
  {
    year: '2024',
    title: 'Future Vision',
    description: 'Continuing to innovate and expand our reach, preparing the next generation of women tech leaders.',
    milestone: 'Ongoing Evolution',
    color: 'orange',
    icon: '🔮'
  }
];

// Floating journey icons
const JourneyIcon = ({ icon, delay, position, color, isVisible }) => {
  const { isMobile, isLowEnd } = getDevicePerformance();
  
  if (isLowEnd) return null;

  const colors = {
    purple: 'text-purple-400/20',
    cyan: 'text-cyan-400/20',
    pink: 'text-pink-400/20',
    violet: 'text-violet-400/20',
    blue: 'text-blue-400/20',
    green: 'text-green-400/20',
    orange: 'text-orange-400/20'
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
const JourneyBackground = () => {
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

  const journeyElements = useMemo(() => [
    '📈', '🎯', '💡', '🌟', '⚡', '🔥', '💎', '🌈'
  ], []);

  if (isLowEnd) return null;

  return (
    <div ref={observerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {journeyElements.map((element, index) => (
        <JourneyIcon
          key={index}
          icon={element}
          delay={index * 400}
          position={{
            top: `${12 + (index * 11)}%`,
            left: `${6 + (index * 14) % 85}%`
          }}
          color={['purple', 'cyan', 'pink', 'violet', 'blue', 'green', 'orange'][index % 7]}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
};

// Timeline item component
const TimelineItem = ({ item, index, isLast }) => {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = createOptimizedObserver(
      (entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 200);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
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
      gradient: 'from-violet-500 to-indigo-500',
      text: 'text-violet-300',
      glow: 'shadow-violet-500/25'
    },
    cyan: {
      bg: 'from-cyan-900/20 to-blue-900/20',
      border: 'border-cyan-500/30',
      gradient: 'from-cyan-500 to-blue-500',
      text: 'text-cyan-300',
      glow: 'shadow-cyan-500/25'
    }
  };

  const colors = colorMap[item.color] || colorMap.violet; // Fallback to violet if color is undefined
  const isEven = index % 2 === 0;

  return (
    <div 
      ref={observerRef}
      className={`timeline-item relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} mb-24 md:mb-32`} // Significantly increased margin for hover effects
    >
      {/* Timeline line and dot */}
      <div className="timeline-line absolute left-6 md:left-1/2 top-0 w-0.5 bg-gradient-to-b from-violet-500/50 to-cyan-500/50 h-full transform md:-translate-x-1/2 z-0">
        {!isLast && <div className="w-full h-full bg-gradient-to-b from-violet-500/30 to-transparent"></div>}
      </div>
      
      {/* Timeline dot */}
      <div className={`timeline-dot absolute left-3 md:left-1/2 top-8 w-6 h-6 bg-gradient-to-r ${colors.gradient} rounded-full transform md:-translate-x-1/2 z-10 transition-all duration-500 ${
        isVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-50'
      } shadow-lg will-change-transform`} style={{ transform: 'translate3d(0, 0, 0)' }}>
        <div className="absolute inset-0 rounded-full animate-ping bg-white/20"></div>
      </div>

      {/* Content */}
      <div className={`timeline-content flex-1 ml-16 md:ml-0 ${isEven ? 'md:mr-8 md:text-right' : 'md:ml-8'} transition-all duration-700 overflow-visible p-4 ${
        isVisible 
          ? 'opacity-100 translate-x-0' 
          : `opacity-0 ${isEven ? 'translate-x-8' : '-translate-x-8'}`
      }`}>
        {/* Year badge */}
        <div className={`inline-block px-4 py-2 bg-gradient-to-r ${colors.gradient} text-white text-sm font-bold rounded-full mb-4 shadow-lg`}>
          {item.year}
        </div>

        {/* Content card with hover padding */}
        <div className="p-6 m-4 overflow-visible"> {/* Significantly increased wrapper padding and margin */}
          <div className={`group bg-gradient-to-br ${colors.bg} backdrop-blur-md border ${colors.border} rounded-2xl p-6 md:p-8 hover:${colors.glow} transition-all duration-500 hover:scale-105 will-change-transform transform-gpu origin-center`} style={{ transform: 'translate3d(0, 0, 0)' }}>
          {/* Icon and title */}
          <div className="flex items-center mb-4">
            <div className={`w-12 h-12 bg-gradient-to-r ${colors.gradient} rounded-xl flex items-center justify-center mr-4 group-hover:rotate-12 transition-transform duration-300 will-change-transform`} style={{ transform: 'translate3d(0, 0, 0)' }}>
              <span className="text-white text-xl">{item.icon}</span>
            </div>
            <div>
              <h3 className={`text-xl md:text-2xl font-bold text-white group-hover:${colors.text} transition-colors duration-300`}>
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm font-medium">
                {item.milestone}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed">
            {item.description}
          </p>
          </div>
        </div> {/* Close the wrapper div */}
      </div>
    </div>
  );
};

// Stats section
const JourneyStats = () => {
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

  const stats = [
    { number: '6+', label: 'Years of Excellence', icon: '🏆' },
    { number: '500+', label: 'Members Empowered', icon: '👥' },
    { number: '100+', label: 'Events Organized', icon: '🎪' },
    { number: '50+', label: 'Industry Partners', icon: '🤝' }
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
          Our Impact in Numbers
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`text-center transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AboutJourneySection = () => {
  return (
    <section className="journey-section w-full relative text-white py-16 md:py-20 overflow-visible"> {/* Changed to overflow-visible for hover effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

      {/* Animated background elements */}
      <JourneyBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6 overflow-visible">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-violet-400 via-cyan-500 to-violet-400 bg-clip-text text-transparent mb-6">
            OUR JOURNEY
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            From humble beginnings to a thriving community of empowered women in technology
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline-container relative py-12 px-8 overflow-visible"> {/* Further increased padding for better hover space */}
          {journeyTimeline.map((item, index) => (
            <TimelineItem 
              key={index} 
              item={item} 
              index={index} 
              isLast={index === journeyTimeline.length - 1}
            />
          ))}
        </div>

        {/* Journey Stats */}
        <JourneyStats />
      </div>
    </section>
  );
};

export default AboutJourneySection;
