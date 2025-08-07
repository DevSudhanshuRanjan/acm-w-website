import { useState, useEffect } from 'react';
import SectionHeader from './SectionHeader';
import AchievementCard from './AchievementCard';
import StatsCard from './StatsCard';

// Trophy and award icons floating animation
const AwardIcons = () => {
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

    const element = document.querySelector('.achievements-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const icons = ['🏆', '🥇', '🎯', '⭐', '🎖️', '👑', '💎', '🔥'];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {icons.map((icon, index) => (
        <div
          key={index}
          className={`absolute text-2xl transition-all duration-1000 ${
            isVisible ? 'opacity-30 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{
            top: `${15 + (index * 10)}%`,
            left: `${10 + (index * 12) % 70}%`,
            animationDelay: `${index * 200}ms`,
            filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.3))'
          }}
        >
          {icon}
        </div>
      ))}
    </div>
  );
};

// Sparkle effects for achievements
const SparkleEffect = ({ delay, position }) => {
  return (
    <div 
      className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-twinkle"
      style={{ 
        ...position,
        animationDelay: `${delay}ms`,
        animationDuration: '3s'
      }}
    />
  );
};

// Floating trophies animation
const FloatingTrophies = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
      <div className="absolute top-1/6 left-1/6 animate-float-trophy">
        <span className="text-4xl">🏆</span>
      </div>
      <div className="absolute top-2/6 right-1/6 animate-float-trophy-delayed">
        <span className="text-3xl">🥇</span>
      </div>
      <div className="absolute bottom-1/6 left-1/4 animate-float-trophy-slow">
        <span className="text-3xl">⭐</span>
      </div>
      <div className="absolute bottom-2/6 right-1/4 animate-float-trophy-reverse">
        <span className="text-4xl">🎯</span>
      </div>
    </div>
  );
};

// Moving success metrics
const MovingMetrics = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
      <div className="absolute top-1/4 left-0 w-full">
        <div className="animate-metric-slide text-yellow-400 font-bold text-sm whitespace-nowrap">
          ◆ Awards Won: 4+ ◆ Years of Excellence: 10+ ◆ Recognition: International ◆
        </div>
      </div>
      <div className="absolute top-3/4 right-0 w-full">
        <div className="animate-metric-slide-reverse text-green-400 font-bold text-sm whitespace-nowrap text-right">
          ◇ Success Rate: 100% ◇ Growth: Exponential ◇ Impact: Nationwide ◇
        </div>
      </div>
    </div>
  );
};

// Success metrics animation
const MetricsAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.querySelector('.achievements-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
      {/* Animated progress bars */}
      <div className={`absolute top-20 left-10 w-16 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-1000 ${
        isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
      }`} />
      <div className={`absolute top-40 right-20 w-12 h-1 bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-1000 delay-300 ${
        isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
      }`} />
      <div className={`absolute bottom-32 left-1/4 w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-1000 delay-500 ${
        isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
      }`} />
    </div>
  );
};

const achievements = [
  {
    title: 'Outstanding Chapter Award - 2023',
    description: 'Awarded by ACM India',
    icon: '🏆',
    colorScheme: 'cyan'
  },
  {
    title: 'Best Student Chapter Award for Outstanding Community Service - 2021',
    description: 'Awarded by ACM India',
    icon: '🌟',
    colorScheme: 'violet'
  },
  {
    title: 'Student Chapter Excellence Award Winners for Outstanding Chapter Activities - 2020',
    description: 'Awarded by ACM International',
    icon: '🎯',
    colorScheme: 'violet'
  },
  {
    title: 'Best Student Chapter Award (Runner Up) - 2016',
    description: 'Awarded by ACM India',
    icon: '🥈',
    colorScheme: 'slate'
  }
];

const stats = [
  {
    title: 'YEAR OF ESTB.',
    value: '2014',
    icon: '📅',
    colorScheme: 'cyan'
  },
  {
    title: 'AWARDS WON',
    value: 3,
    icon: '🏅',
    colorScheme: 'violet',
    hasCounter: true
  },
  {
    title: 'HAPPY MEMBERS',
    value: 600,
    icon: '👥',
    colorScheme: 'violet',
    hasCounter: true,
    suffix: '+'
  },
  {
    title: 'CUPS OF COFFEE',
    value: 1000,
    icon: '☕',
    colorScheme: 'cyan',
    hasCounter: true,
    suffix: '+'
  }
];

const AchievementsSection = () => {
  return (
    <div className="achievements-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

      {/* Animated background elements */}
      <AwardIcons />
      <MetricsAnimation />
      <FloatingTrophies />
      <MovingMetrics />

      {/* Sparkle effects */}
      <SparkleEffect delay={0} position={{ top: '15%', left: '20%' }} />
      <SparkleEffect delay={800} position={{ top: '30%', right: '25%' }} />
      <SparkleEffect delay={400} position={{ bottom: '25%', left: '30%' }} />
      <SparkleEffect delay={1200} position={{ bottom: '15%', right: '35%' }} />
      <SparkleEffect delay={600} position={{ top: '60%', left: '15%' }} />
      <SparkleEffect delay={1000} position={{ top: '80%', right: '20%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader title="ACHIEVEMENTS" />

        {/* Awards Grid */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-16 achievements-grid">
          {achievements.map((achievement, index) => (
            <div 
              key={index}
              className="opacity-0 animate-slide-in-left"
              style={{ 
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <AchievementCard {...achievement} />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="opacity-0 animate-bounce-in"
              style={{ 
                animationDelay: `${600 + (index * 100)}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <StatsCard {...stat} />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(50px);
          }
          50% {
            transform: scale(1.05) translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        @keyframes float-trophy {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
        @keyframes float-trophy-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-8deg); }
        }
        @keyframes float-trophy-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-trophy-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-35px) rotate(-12deg); }
        }
        @keyframes metric-slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes metric-slide-reverse {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.6s ease-out;
        }
        .animate-bounce-in {
          animation: bounce-in 0.7s ease-out;
        }
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        .animate-float-trophy {
          animation: float-trophy 4s ease-in-out infinite;
        }
        .animate-float-trophy-delayed {
          animation: float-trophy-delayed 5s ease-in-out infinite;
          animation-delay: 1s;
        }
        .animate-float-trophy-slow {
          animation: float-trophy-slow 6s ease-in-out infinite;
          animation-delay: 2s;
        }
        .animate-float-trophy-reverse {
          animation: float-trophy-reverse 4.5s ease-in-out infinite;
          animation-delay: 1.5s;
        }
        .animate-metric-slide {
          animation: metric-slide 20s linear infinite;
        }
        .animate-metric-slide-reverse {
          animation: metric-slide-reverse 25s linear infinite;
        }
        
        /* Card Grid Uniformity */
        .achievements-grid {
          grid-auto-rows: 1fr;
        }
        
        .achievements-grid > div {
          display: flex;
          height: 100%;
        }
        
        .achievements-grid > div > div {
          flex: 1;
        }
      `}</style>
    </div>
  );
};

export default AchievementsSection;
