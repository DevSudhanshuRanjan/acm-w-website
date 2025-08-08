import React, { Suspense, lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Target, Award } from 'lucide-react';
import UniversalHeroSection from '../UniversalHeroSection';

const AboutHeroSection = () => {
  const navigate = useNavigate();

  const handleTeamNavigation = () => {
    navigate('/team');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Custom icons for About page
  const AboutIcons = () => (
    <div className="flex justify-center gap-6 mb-8">
      <div 
        className="p-4 bg-white/8 backdrop-blur-sm rounded-full border border-white/15 animate-float will-change-transform"
        style={{ transform: 'translateZ(0)' }}
      >
        <Users className="w-8 h-8 text-purple-400" />
      </div>
      <div 
        className="p-4 bg-white/8 backdrop-blur-sm rounded-full border border-white/15 animate-float will-change-transform" 
        style={{ 
          animationDelay: '0.5s',
          transform: 'translateZ(0)'
        }}
      >
        <Target className="w-8 h-8 text-cyan-400" />
      </div>
      <div 
        className="p-4 bg-white/8 backdrop-blur-sm rounded-full border border-white/15 animate-float will-change-transform" 
        style={{ 
          animationDelay: '1s',
          transform: 'translateZ(0)'
        }}
      >
        <Award className="w-8 h-8 text-pink-400" />
      </div>
    </div>
  );

  return (
    <div className="about-hero w-full relative">
      <UniversalHeroSection
        title="About Us"
        subtitle="Empowering Women in Technology Through Innovation & Excellence"
        description="Discover our mission, vision, and the incredible journey of UPES ACM-W Student Chapter as we continue to break barriers and build the future of technology."
        onScrollAction={handleTeamNavigation}
        customIcons={<AboutIcons />}
        backgroundIntensity="normal"
        animationDelay={400}
        showScrollIndicator={true}
        scrollTarget="about-content"
        pageType="about"
        ctaText="Meet the Dreamers"
      />

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default AboutHeroSection;
