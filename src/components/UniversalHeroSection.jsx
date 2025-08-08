import React, { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import UniversalHeroBackground from './UniversalHeroBackground';

const UniversalHeroSection = React.memo(({ 
  title,
  subtitle,
  description,
  icon: IconComponent,
  onScrollAction,
  scrollTarget = null,
  animationDelay = 300,
  backgroundIntensity = 'normal',
  customIcons = null,
  showScrollIndicator = true,
  className = '',
  pageType = 'default'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Smooth loading animation
    requestAnimationFrame(() => {
      setIsLoaded(true);
    });
  }, []);

  const handleScrollAction = React.useCallback(() => {
    if (onScrollAction) {
      onScrollAction();
    } else if (scrollTarget) {
      const element = document.getElementById(scrollTarget) || document.querySelector(scrollTarget);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [onScrollAction, scrollTarget]);

  // Default icons for various pages
  const DefaultIcons = () => (
    <div className="flex justify-center gap-6 mb-6">
      {IconComponent && (
        <div 
          className="p-4 bg-white/8 backdrop-blur-sm rounded-full border border-white/15 animate-float will-change-transform"
          style={{ transform: 'translateZ(0)' }}
        >
          <IconComponent className="w-8 h-8 text-purple-400" />
        </div>
      )}
      
      <div 
        className="p-4 bg-white/8 backdrop-blur-sm rounded-full border border-white/15 animate-float will-change-transform" 
        style={{ 
          animationDelay: '0.5s',
          transform: 'translateZ(0)'
        }}
      >
        <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full opacity-80" />
      </div>
      
      <div 
        className="p-4 bg-white/8 backdrop-blur-sm rounded-full border border-white/15 animate-float will-change-transform" 
        style={{ 
          animationDelay: '1s',
          transform: 'translateZ(0)'
        }}
      >
        <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-violet-400 rounded-full opacity-80" />
      </div>
    </div>
  );

  return (
    <div className={`relative w-full h-screen flex items-center justify-center text-white overflow-hidden cursor-pointer ${className}`}>
      {/* Universal animated background */}
      <UniversalHeroBackground intensity={backgroundIntensity} pageType={pageType} />
      
      {/* Main content container */}
      <div 
        className={`relative z-20 text-center px-6 max-w-6xl transition-all duration-1000 will-change-transform ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ 
          animationDelay: `${animationDelay}ms`,
          transform: 'translateZ(0)',
          marginTop: '2rem' // Add some top margin to avoid navbar overlap
        }}
      >
        {/* Animated icons */}
        {customIcons || <DefaultIcons />}

        {/* Hero text with optimized animations */}
        <div className="space-y-4">
          {/* Subtitle */}
          {subtitle && (
            <div className="overflow-hidden">
              <p 
                className="text-lg md:text-xl text-purple-300 font-medium animate-slide-up will-change-transform"
                style={{ 
                  fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
                  animationDelay: `${animationDelay + 300}ms`,
                  transform: 'translateZ(0)'
                }}
              >
                {subtitle}
              </p>
            </div>
          )}

          {/* Main title */}
          <div className="space-y-4">
            <div className="overflow-hidden">
              <h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight animate-slide-up will-change-transform"
                style={{ 
                  fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
                  animationDelay: `${animationDelay + 600}ms`,
                  transform: 'translateZ(0)'
                }}
              >
                <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                  {title}
                </span>
              </h1>
            </div>
          </div>

          {/* Description */}
          {description && (
            <div className="overflow-hidden">
              <p 
                className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-slide-up will-change-transform"
                style={{ 
                  fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
                  animationDelay: `${animationDelay + 900}ms`,
                  transform: 'translateZ(0)'
                }}
              >
                {description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Optimized scroll indicator */}
      {showScrollIndicator && (
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce will-change-transform"
          style={{ 
            animationDelay: `${animationDelay + 1200}ms`,
            transform: 'translateZ(0)'
          }}
        >
          <button
            onClick={handleScrollAction}
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 group will-change-transform"
            aria-label="Scroll to content"
            style={{ transform: 'translateZ(0)' }}
          >
            <ArrowDown className="w-6 h-6 text-white group-hover:text-purple-300 transition-colors duration-300" />
          </button>
        </div>
      )}
    </div>
  );
});

UniversalHeroSection.displayName = 'UniversalHeroSection';

export default UniversalHeroSection;
