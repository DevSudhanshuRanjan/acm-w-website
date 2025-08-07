import React, { useRef, useEffect } from "react";
import TeamHeroSection from "../components/team/TeamHeroSection";
import TeamSection from "../components/team/TeamSection";
import { boe, executives, office_bearers } from "../data/teamData";
import { ViewportOptimizedSection } from "../utils/performanceUtils.jsx";
import { preloadImages, getLoadingStrategy } from "../utils/imageOptimization";

const Team = () => {
  const heroSectionRef = useRef(null);
  const boeSection = useRef(null);

  // Preload critical images on component mount
  useEffect(() => {
    const loadingStrategy = getLoadingStrategy();
    
    if (loadingStrategy.shouldPreload) {
      // Preload first few BOE member images (they appear first)
      const criticalImages = boe.slice(0, loadingStrategy.batchSize).map(member => member.image);
      preloadImages(criticalImages);
    }
  }, []);

  const scrollToBOE = () => {
    boeSection.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div ref={heroSectionRef} className="hero-section overflow-hidden bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] min-h-screen text-white" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      {/* Hero Section */}
      <TeamHeroSection onScrollToTeam={scrollToBOE} />

      {/* Team Sections */}
      <div className="bg-gradient-to-br from-[#0a0015] via-[#1a0033] to-[#000000]">
        <ViewportOptimizedSection fallbackHeight="600px">
          <TeamSection 
            ref={boeSection}
            title="Board Of Executives" 
            items={boe} 
            className="boe-section-start" 
          />
        </ViewportOptimizedSection>
        
        <ViewportOptimizedSection fallbackHeight="600px">
          <TeamSection 
            title="Executives" 
            items={executives} 
            className="executives-section-start" 
          />
        </ViewportOptimizedSection>
        
        <ViewportOptimizedSection fallbackHeight="600px">
          <TeamSection 
            title="Office Bearers" 
            items={office_bearers} 
            className="office_bearers-section-start" 
          />
        </ViewportOptimizedSection>
      </div>
    </div>
  );
};

export default Team;
