import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, Camera, Images, Sparkles } from 'lucide-react';

// Performance-optimized particle system with reduced calculations
const ParticleSystem = React.memo(() => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const particles = [];
    const maxParticles = 30; // Reduced for better performance

    // Set canvas size with device pixel ratio optimization
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Optimized particle class
    class Particle {
      constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.vx = (Math.random() - 0.5) * 0.3; // Reduced speed for smoother animation
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.color = `hsl(${280 + Math.random() * 40}, 70%, 70%)`;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = window.innerWidth;
        if (this.x > window.innerWidth) this.x = 0;
        if (this.y < 0) this.y = window.innerHeight;
        if (this.y > window.innerHeight) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Optimized animation loop with RAF throttling
    let lastTime = 0;
    const targetFPS = 30; // Reduced FPS for better performance
    const frameDelay = 1000 / targetFPS;

    const animate = (currentTime) => {
      if (currentTime - lastTime >= frameDelay) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        
        particles.forEach(particle => {
          particle.update();
          particle.draw();
        });

        lastTime = currentTime;
      }
      requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none will-change-transform"
      style={{ 
        mixBlendMode: 'screen',
        transform: 'translateZ(0)', // GPU acceleration
        contentVisibility: 'auto'
      }}
    />
  );
});

ParticleSystem.displayName = 'ParticleSystem';

// Performance-optimized background component
const OptimizedBackground = React.memo(({ mousePosition }) => {
  return (
    <div 
      className="absolute inset-0 transition-all duration-700 will-change-transform"
      style={{
        background: `
          radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
            rgba(154, 130, 243, 0.3) 0%, 
            rgba(147, 51, 234, 0.2) 25%, 
            rgba(13, 27, 42, 0.8) 50%, 
            rgba(26, 0, 51, 1) 100%
          ),
          linear-gradient(135deg, 
            #1a0033 0%, 
            #0d1b2a 50%, 
            #000000 100%
          )
        `,
        transform: 'translateZ(0)', // GPU acceleration
        contentVisibility: 'auto'
      }}
    />
  );
});

OptimizedBackground.displayName = 'OptimizedBackground';

const GalleryHero = React.memo(() => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

    let ticking = false;
    const handleMouseMove = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setMousePosition({
            x: (e.clientX / window.innerWidth) * 100,
            y: (e.clientY / window.innerHeight) * 100
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToGallery = React.useCallback(() => {
    const element = document.getElementById('gallery-content');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden">
      {/* Optimized dynamic gradient background with mouse tracking */}
      <OptimizedBackground mousePosition={mousePosition} />

      {/* Optimized particle system */}
      <ParticleSystem />
      
      {/* Main content container */}
      <div className={`relative z-20 text-center px-6 max-w-6xl transition-all duration-1000 will-change-transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Animated icons with GPU acceleration */}
        <div className="flex justify-center gap-6 mb-8">
          <div 
            className="p-4 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 animate-float will-change-transform"
            style={{ transform: 'translateZ(0)' }}
          >
            <Camera className="w-8 h-8 text-purple-400" />
          </div>
          <div 
            className="p-4 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 animate-float will-change-transform" 
            style={{ 
              animationDelay: '0.5s',
              transform: 'translateZ(0)'
            }}
          >
            <Images className="w-8 h-8 text-cyan-400" />
          </div>
          <div 
            className="p-4 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 animate-float will-change-transform" 
            style={{ 
              animationDelay: '1s',
              transform: 'translateZ(0)'
            }}
          >
            <Sparkles className="w-8 h-8 text-pink-400" />
          </div>
        </div>

        {/* Hero text with optimized animations */}
        <div className="space-y-6">
          {/* Subtitle */}
          <div className="overflow-hidden">
            <p 
              className="text-lg md:text-xl text-purple-300 font-medium animate-slide-up will-change-transform"
              style={{ 
                fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
                animationDelay: '0.3s',
                transform: 'translateZ(0)'
              }}
            >
              Visual Stories • Captured Moments • Shared Memories
            </p>
          </div>

          {/* Main title */}
          <div className="space-y-4">
            <div className="overflow-hidden">
              <h1 
                className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black leading-tight animate-slide-up will-change-transform"
                style={{ 
                  fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
                  animationDelay: '0.6s',
                  transform: 'translateZ(0)'
                }}
              >
                <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                  GALLERY
                </span>
              </h1>
            </div>
            
            <div className="overflow-hidden">
              <h2 
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white/90 animate-slide-up will-change-transform"
                style={{ 
                  fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
                  animationDelay: '0.9s',
                  transform: 'translateZ(0)'
                }}
              >
                Where Innovation Meets
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> Inspiration</span>
              </h2>
            </div>
          </div>

          {/* Description */}
          <div className="overflow-hidden">
            <p 
              className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-slide-up will-change-transform"
              style={{ 
                fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
                animationDelay: '1.2s',
                transform: 'translateZ(0)'
              }}
            >
              Immerse yourself in a curated collection of our most impactful moments, 
              breakthrough achievements, and community celebrations that define our journey 
              in technology and innovation.
            </p>
          </div>
        </div>
      </div>

      {/* Optimized scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce will-change-transform">
        <button
          onClick={scrollToGallery}
          className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 group will-change-transform"
          aria-label="Scroll to gallery"
          style={{ transform: 'translateZ(0)' }}
        >
          <ArrowDown className="w-6 h-6 text-white group-hover:text-purple-300 transition-colors duration-300" />
        </button>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg) translateZ(0); }
          50% { transform: translateY(-20px) rotate(180deg) translateZ(0); }
        }
        @keyframes slide-up {
          from { 
            opacity: 0; 
            transform: translateY(30px) translateZ(0); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) translateZ(0); 
          }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg) translateZ(0); }
          to { transform: rotate(360deg) translateZ(0); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        /* Performance optimizations */
        .will-change-transform {
          will-change: transform;
        }
        
        /* Responsive adjustments */
        @media (max-width: 640px) {
          .text-6xl { font-size: 3rem; }
          .text-7xl { font-size: 3.5rem; }
          .text-8xl { font-size: 4rem; }
          .text-9xl { font-size: 4.5rem; }
        }
      `}</style>
    </div>
  );
});

GalleryHero.displayName = 'GalleryHero';

export default GalleryHero;
