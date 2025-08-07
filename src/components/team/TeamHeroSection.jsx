import React from "react";
import SplitText from "../SplitText";
import LightRays from "../LightRays";

const TeamHeroSection = ({ onScrollToTeam }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-8" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      {/* Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0015] via-[#1a0033] to-black z-[-3]" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-purple-900/30 z-[-2]" />

      {/* Particles */}
      <div className="absolute inset-0 opacity-30 z-[-1]">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-pink-300 rounded-full animate-bounce delay-1000" />
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-blue-300 rounded-full animate-pulse delay-2000" />
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-purple-300 rounded-full animate-bounce delay-500" />
      </div>

      {/* Light Rays */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1.5}
          lightSpread={0.9}
          rayLength={2.5}
          followMouse={true}
          mouseInfluence={0.3}
          noiseAmount={0.15}
          distortion={0.18}
          pulsating={true}
          className="opacity-60"
        />
      </div>

      {/* Blur Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm z-0" />

      {/* Floating Gradient Blobs */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-2xl animate-pulse z-0" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-2xl animate-pulse delay-2000 z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h1 className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight text-center">
          {/* Line 1: "Meet Our" */}
          <div className="block mb-4">
            <SplitText
              text="Meet Our"
              charClassName="inline-block"
              delay={100}
              duration={0.8}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 100, scale: 0.7 }}
              to={{ opacity: 1, y: 0, scale: 1 }}
            />
          </div>

          {/* Line 2: "Exceptional Team" */}
          <div className="block">
            <span className="mr-8">
              <SplitText
                text="Exceptional"
                charClassName="inline-block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400"
                delay={300}
                duration={0.8}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 100, scale: 0.7 }}
                to={{ opacity: 1, y: 0, scale: 1 }}
              />
            </span>
            <SplitText
              text="Team"
              charClassName="inline-block bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-blue-300"
              delay={500}
              duration={0.8}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 100, scale: 0.7 }}
              to={{ opacity: 1, y: 0, scale: 1 }}
            />
          </div>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 text-white/80 text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto">
          Discover the brilliant minds behind our success
        </p>

        {/* CTA Button */}
        <div className="mt-12">
          <button 
            onClick={onScrollToTeam}
            className="relative group px-8 py-4 rounded-full border border-white/20 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 text-white text-lg font-medium hover:scale-105 hover:shadow-xl transition-all duration-500"
          >
            <span className="z-10 relative">Meet the Team</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-pink-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center animate-bounce">
          <span className="text-white/70 text-sm tracking-wider uppercase mb-2">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center items-start relative overflow-hidden group">
            <div className="w-1.5 h-3 bg-white/70 rounded-full mt-2 animate-ping" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamHeroSection;
