import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import LightRays from '../LightRays';

// Lazy load animation components
const SplitText = lazy(() => 
  new Promise(resolve => 
    requestIdleCallback(() => 
      import("../SplitText").then(resolve)
    )
  )
);

const BlurText = lazy(() => 
  new Promise(resolve => 
    requestIdleCallback(() => 
      import("../BlurText").then(resolve)
    )
  )
);

const AboutHeroSection = () => {
  const navigate = useNavigate();

  const handleTeamNavigation = () => {
    navigate('/team');
    // Scroll to top when navigating to team page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="about-hero w-full h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background Layer - Matching Team Page */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0015] via-[#1a0033] to-black z-0" />
      
      {/* Gradient Overlay - Matching Team Page */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-purple-900/30 z-1" />

      {/* LightRays Effects - Centralized spotlight like in reference image */}
      <div className="absolute inset-0 z-2">
        {/* Main central light rays - Primary spotlight effect */}
        <LightRays
          raysOrigin="top-center"
          raysColor="#a855f7"
          raysSpeed={0.3}
          lightSpread={2.5}
          rayLength={3.0}
          pulsating={true}
          fadeDistance={1.2}
          saturation={1.5}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.02}
          distortion={0.01}
          className="opacity-70"
        />
        
        {/* Secondary rays for depth - slightly offset */}
        <LightRays
          raysOrigin="top-center"
          raysColor="#8b5cf6"
          raysSpeed={0.4}
          lightSpread={2.0}
          rayLength={2.5}
          pulsating={false}
          fadeDistance={1.0}
          saturation={1.3}
          followMouse={false}
          noiseAmount={0.03}
          distortion={0.015}
          className="opacity-50"
        />
        
        {/* Subtle wide rays for background glow */}
        <LightRays
          raysOrigin="top-center"
          raysColor="#9333ea"
          raysSpeed={0.2}
          lightSpread={3.0}
          rayLength={2.0}
          pulsating={true}
          fadeDistance={1.5}
          saturation={1.1}
          followMouse={false}
          noiseAmount={0.01}
          className="opacity-30"
        />
      </div>

      {/* Minimal background enhancements */}
      <div className="absolute inset-0 z-3">
        {/* Subtle central glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-radial from-purple-600/8 via-violet-600/3 to-transparent rounded-full blur-3xl" />
        
        {/* Minimal corner accents */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br from-purple-600/15 to-transparent rounded-full blur-2xl" />
        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-gradient-to-br from-indigo-600/12 to-transparent rounded-full blur-2xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Main Heading */}
        <div className="mb-8">
          <Suspense fallback={
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-tight" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
              About Us
            </h1>
          }>
            <SplitText
              text="About Us"
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-tight"
              style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}
              delay={100}
              duration={0.8}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 60, rotateX: -90 }}
              to={{ opacity: 1, y: 0, rotateX: 0 }}
              threshold={0.5}
              rootMargin="-20px"
              textAlign="center"
            />
          </Suspense>
        </div>

        {/* Subtitle */}
        <div className="mb-12">
          <Suspense fallback={
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#9a82f3] leading-relaxed max-w-4xl mx-auto" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
              Empowering Women in Technology Through Innovation & Excellence
            </h2>
          }>
            <div style={{ animationDelay: '1.2s', opacity: 0, fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }} className="animate-fadeIn">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent leading-relaxed max-w-4xl mx-auto">
                Empowering Women in Technology Through Innovation & Excellence
              </h2>
            </div>
          </Suspense>
        </div>

        {/* Description */}
        <div className="mb-16">
          <Suspense fallback={
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
              Discover our mission, vision, and the incredible journey of UPES ACM-W Student Chapter as we continue to break barriers and build the future of technology.
            </p>
          }>
            <div style={{ animationDelay: '2.0s', opacity: 0, fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }} className="animate-fadeIn">
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Discover our mission, vision, and the incredible journey of UPES ACM-W Student Chapter as we continue to break barriers and build the future of technology.
              </p>
            </div>
          </Suspense>
        </div>

        {/* Action Button */}
        <div className="flex justify-center items-center">
          <div style={{ animationDelay: '2.8s', opacity: 0, fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }} className="animate-fadeIn">
            <button 
              onClick={handleTeamNavigation}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-500 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-full hover:scale-105 cursor-pointer"
            >
              <span className="relative z-10">Meet Our Team</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutHeroSection;
