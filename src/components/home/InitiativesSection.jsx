import { useState, useEffect } from 'react';
import SectionHeader from './SectionHeader';
import InitiativeCard from './InitiativeCard';

// Animated coding symbols for initiatives
const CodingSymbols = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.querySelector('.initiatives-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const symbols = ['{ }', '< />', '++', '--', '===', '!==', '&&', '||', '=>'];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
      {symbols.map((symbol, index) => (
        <div
          key={index}
          className={`absolute text-cyan-400/30 font-mono text-lg md:text-xl transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-45'
          }`}
          style={{
            top: `${10 + (index * 9)}%`,
            left: `${8 + (index * 11) % 75}%`,
            animationDelay: `${index * 150}ms`
          }}
        >
          {symbol}
        </div>
      ))}
    </div>
  );
};

// Floating geometric shapes
const GeometricShape = ({ type, delay, position, color }) => {
  const shapes = {
    circle: 'rounded-full',
    square: 'rounded-sm',
    diamond: 'rounded-md rotate-45'
  };

  const colors = {
    cyan: 'bg-cyan-500/20',
    violet: 'bg-violet-500/20',
    pink: 'bg-pink-500/20'
  };

  return (
    <div 
      className={`w-4 h-4 ${shapes[type]} ${colors[color]} absolute animate-orbit`}
      style={{ 
        ...position,
        animationDelay: `${delay}ms`,
        animationDuration: '8s'
      }}
    />
  );
};

// Continuous scrolling code snippets
const ScrollingCode = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-15">
      <div className="absolute top-1/6 left-0 w-full">
        <div className="animate-scroll-right text-green-400 font-mono text-xs whitespace-nowrap">
          for(let day = 1; day &lt;= 21; day++) &#123; code(); learn(); grow(); &#125;
        </div>
      </div>
      <div className="absolute top-2/6 right-0 w-full">
        <div className="animate-scroll-left text-blue-400 font-mono text-xs whitespace-nowrap text-right">
          while(passion) &#123; innovate(); inspire(); impact++; &#125;
        </div>
      </div>
      <div className="absolute top-3/6 left-0 w-full">
        <div className="animate-scroll-right-delayed text-purple-400 font-mono text-xs whitespace-nowrap">
          const spyC = students =&gt; students.map(s =&gt; s.masterC());
        </div>
      </div>
      <div className="absolute top-4/6 right-0 w-full">
        <div className="animate-scroll-left-delayed text-cyan-400 font-mono text-xs whitespace-nowrap text-right">
          setInterval(() =&gt; &#123; codeAnytime(); &#125;, 0);
        </div>
      </div>
      <div className="absolute top-5/6 left-0 w-full">
        <div className="animate-scroll-right-slow text-pink-400 font-mono text-xs whitespace-nowrap">
          // Empowering tomorrow's tech leaders through code
        </div>
      </div>
    </div>
  );
};

// Binary rain effect
const BinaryRain = () => {
  const [drops, setDrops] = useState([]);

  useEffect(() => {
    const createDrop = () => ({
      id: Math.random(),
      x: Math.random() * 100,
      delay: Math.random() * 2000,
      duration: 3000 + Math.random() * 2000,
      binary: Math.random() > 0.5 ? '1' : '0'
    });

    const newDrops = Array.from({ length: 15 }, createDrop);
    setDrops(newDrops);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
      {drops.map(drop => (
        <div
          key={drop.id}
          className="absolute text-green-400 font-mono text-xs animate-pulse"
          style={{
            left: `${drop.x}%`,
            top: '-10px',
            animationDelay: `${drop.delay}ms`,
            animationDuration: `${drop.duration}ms`
          }}
        >
          {drop.binary}
        </div>
      ))}
    </div>
  );
};

const initiatives = [
  {
    title: '21 Days Of Code',
    description: 'We launched 21 Days of Code to promote competitive programming and instil coding as a daily habit. Every year, we witness active programmers join with the spirit to learn, code and practice consistently.',
    icon: '21',
    colorScheme: 'cyan'
  },
  {
    title: 'CODE ANYTIME',
    description: 'Code Anytime is our round-the-year initiative to encourage free-spirited coding among beginners and amplify their passion for programming. This program provides continuous learning opportunities and coding challenges throughout the year.',
    icon: '∞',
    colorScheme: 'violet'
  },
  {
    title: 'SPY-C',
    description: 'SPY-C is an initiative to build core programming foundations and help students overcome their fear of coding by perfecting their knowledge of the C language through guidance from experienced seniors.',
    icon: 'C',
    colorScheme: 'violet'
  },
  {
    title: 'Hour Of Code',
    description: 'Our CSR team puts words to action, bringing smiles to underprivileged communities. The team delivers education in exciting ways, making activities interactive and engaging while promoting digital literacy and coding awareness.',
    icon: '1h',
    colorScheme: 'cyan'
  }
];

const InitiativesSection = () => {
  return (
    <div className="initiatives-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

      {/* Animated background elements */}
      <CodingSymbols />
      <BinaryRain />
      <ScrollingCode />

      {/* Floating geometric shapes */}
      <GeometricShape type="circle" delay={0} position={{ top: '15%', left: '5%' }} color="cyan" />
      <GeometricShape type="square" delay={800} position={{ top: '25%', right: '10%' }} color="violet" />
      <GeometricShape type="diamond" delay={400} position={{ bottom: '20%', left: '15%' }} color="pink" />
      <GeometricShape type="circle" delay={1200} position={{ bottom: '30%', right: '20%' }} color="cyan" />
      <GeometricShape type="square" delay={600} position={{ top: '60%', left: '8%' }} color="violet" />
      <GeometricShape type="diamond" delay={1000} position={{ top: '70%', right: '12%' }} color="pink" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader title="INITIATIVES" />

        {/* Initiatives Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 initiatives-grid">
          {initiatives.map((initiative, index) => (
            <div 
              key={index}
              className="opacity-0 animate-fade-in-up"
              style={{ 
                animationDelay: `${index * 200}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <InitiativeCard {...initiative} />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes orbit {
          0% { transform: translateX(0) translateY(0) rotate(0deg); }
          25% { transform: translateX(30px) translateY(-30px) rotate(90deg); }
          50% { transform: translateX(0) translateY(-60px) rotate(180deg); }
          75% { transform: translateX(-30px) translateY(-30px) rotate(270deg); }
          100% { transform: translateX(0) translateY(0) rotate(360deg); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes scroll-left {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes scroll-right-delayed {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes scroll-left-delayed {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes scroll-right-slow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        .animate-orbit {
          animation: orbit 8s ease-in-out infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 12s linear infinite;
        }
        .animate-scroll-left {
          animation: scroll-left 14s linear infinite;
        }
        .animate-scroll-right-delayed {
          animation: scroll-right-delayed 16s linear infinite;
        }
        .animate-scroll-left-delayed {
          animation: scroll-left-delayed 18s linear infinite;
        }
        .animate-scroll-right-slow {
          animation: scroll-right-slow 22s linear infinite;
        }
        .initiatives-grid {
          display: grid;
          grid-auto-rows: 1fr;
        }
        .initiatives-grid > * {
          display: flex;
        }
        .initiatives-grid .initiative-card {
          flex: 1;
        }
      `}</style>
    </div>
  );
};

export default InitiativesSection;
