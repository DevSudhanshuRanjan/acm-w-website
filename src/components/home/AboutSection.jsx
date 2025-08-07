import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import groupImage from "../../assets/img/group_image.webp";
import groupImageGhibli from "../../assets/img/group_image_ghibli.webp";
import SectionHeader from "./SectionHeader";

// Floating particles component for About section
const FloatingParticle = ({ delay = 0, size = 'small', color = 'purple', position }) => {
  const sizeClasses = {
    small: 'w-1 h-1',
    medium: 'w-2 h-2',
    large: 'w-3 h-3'
  };

  const colorClasses = {
    purple: 'bg-purple-400',
    cyan: 'bg-cyan-400',
    pink: 'bg-pink-400',
    white: 'bg-white'
  };

  return (
    <div 
      className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full absolute animate-float`}
      style={{ 
        ...position,
        animationDelay: `${delay}ms`,
        animationDuration: '6s'
      }}
    />
  );
};

// Continuously moving code lines
const MovingCodeLines = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
      <div className="absolute top-1/4 left-0 w-full">
        <div className="animate-slide-right text-cyan-400 font-mono text-sm whitespace-nowrap">
          const empowerWomen = () =&gt; &#123; console.log('Building the future together'); &#125;
        </div>
      </div>
      <div className="absolute top-1/2 right-0 w-full">
        <div className="animate-slide-left text-purple-400 font-mono text-sm whitespace-nowrap text-right">
          function inspire() &#123; return 'Technology + Passion = Innovation'; &#125;
        </div>
      </div>
      <div className="absolute top-3/4 left-0 w-full">
        <div className="animate-slide-right-slow text-pink-400 font-mono text-sm whitespace-nowrap">
          // Women in tech leading the digital revolution
        </div>
      </div>
    </div>
  );
};

// Animated text reveal component
const AnimatedText = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {children}
    </div>
  );
};

// Code-themed background elements
const CodeElements = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.querySelector('.about-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const codeSnippets = ['{', '}', '<>', '/>', '&&', '||', '==='];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {codeSnippets.map((snippet, index) => (
        <div
          key={index}
          className={`absolute text-purple-500/10 font-mono text-2xl md:text-3xl transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{
            top: `${15 + (index * 12)}%`,
            left: `${5 + (index * 13) % 80}%`,
            animationDelay: `${index * 200}ms`
          }}
        >
          {snippet}
        </div>
      ))}
    </div>
  );
};

const AboutSection = () => {
  return (
    <div className="about-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden content-visibility-auto contain-paint">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1] translate-z-0" />

      {/* Animated code elements background */}
      <CodeElements />
      
      {/* Moving code lines */}
      <MovingCodeLines />

      {/* Floating particles */}
      <FloatingParticle delay={0} size="small" color="purple" position={{ top: '20%', left: '10%' }} />
      <FloatingParticle delay={1000} size="medium" color="cyan" position={{ top: '30%', right: '15%' }} />
      <FloatingParticle delay={500} size="small" color="pink" position={{ bottom: '25%', left: '20%' }} />
      <FloatingParticle delay={1500} size="large" color="white" position={{ bottom: '15%', right: '25%' }} />
      <FloatingParticle delay={800} size="medium" color="purple" position={{ top: '60%', left: '5%' }} />
      <FloatingParticle delay={1200} size="small" color="cyan" position={{ top: '80%', right: '10%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 transform-gpu">
        <SectionHeader title="ABOUT" />

        {/* About content */}
        <div className="about-section-container mx-auto w-full max-w-6xl">
          <div className="container grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Photo container - left side */}
            <AnimatedText delay={200}>
              <div className="photo-container order-2 md:order-1 flex justify-center">
                <div className="group w-full max-w-sm md:max-w-md h-auto rounded-3xl shadow-2xl transform-gpu transition-all duration-500 hover:scale-105 hover:shadow-purple-500/25 hover:rotate-1 border-2 border-purple-400/30 aspect-[4/3] overflow-hidden relative will-change-transform contain-paint">
                  <img 
                    src={groupImage} 
                    alt="ACM-W Group"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 will-change-opacity transform-gpu"
                    loading="eager"
                    decoding="async"
                    width="640"
                    height="480"
                    fetchpriority="high"
                  />
                  {typeof window !== 'undefined' && window.innerWidth > 768 && (
                    <img 
                      src={groupImageGhibli}
                      alt="ACM-W Group Ghibli Style"
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 will-change-opacity opacity-0 group-hover:opacity-100 transform-gpu"
                      loading="lazy"
                      decoding="async"
                      width="640"
                      height="480"
                    />
                  )}
                  
                  {/* Animated border effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </div>
                </div>
              </div>
            </AnimatedText>

            {/* Text container - right side */}
            <div className="text-container order-1 md:order-2">
              <div className="space-y-6">
                <AnimatedText delay={400}>
                  <div className="space-y-3">
                    <h3 className="text-xl md:text-2xl font-semibold text-white">
                      WE ARE UPES ACM-W STUDENT CHAPTER
                    </h3>
                  </div>
                </AnimatedText>

                <AnimatedText delay={600}>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    UPES ACM-W is an associated student chapter established 5
                    years after UPES ACM, with the prime objective of empowering
                    women in technology while promoting practical technological
                    knowledge in young university students.
                  </p>
                </AnimatedText>

                <AnimatedText delay={800}>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    We work round-the-clock to hone the adroit programmer in our
                    girl members through many events, workshops, fests,
                    contests, and talks all year long. Our student body is
                    headed by confident and proficient members who work
                    seamlessly for this cause.
                  </p>
                </AnimatedText>
              </div>
            </div>
          </div>
        </div>

        {/* Link to About page */}
        <AnimatedText delay={1000}>
          <div className="flex justify-center mt-12">
            <Link
              to="/about"
              className="nbutton group relative overflow-hidden px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-xl text-white font-semibold transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 hover:-translate-y-1 flex items-center justify-center gap-2 transform-gpu will-change-transform"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/40 group-hover:to-pink-600/40 transition-colors duration-300"></div>
              <span className="relative z-10 text-sm md:text-base">
                Know More →
              </span>
              <i className="ti-angle-right relative z-10 transform transition-transform duration-300 group-hover:translate-x-1"></i>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </div>
            </Link>
          </div>
        </AnimatedText>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes slide-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes slide-left {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes slide-right-slow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-slide-right {
          animation: slide-right 15s linear infinite;
        }
        .animate-slide-left {
          animation: slide-left 18s linear infinite;
        }
        .animate-slide-right-slow {
          animation: slide-right-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AboutSection;
