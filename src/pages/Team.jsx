import React, { useRef } from "react";
import TeamHeroSection from "../components/team/TeamHeroSection";
import TeamSection from "../components/team/TeamSection";
import { boe, executives, office_bearers } from "../data/teamData";

const Team = () => {
  const heroSectionRef = useRef(null);
  const boeSection = useRef(null);

  const scrollToBOE = () => {
    boeSection.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div ref={heroSectionRef} className="hero-section overflow-hidden">
      {/* Hero Section */}
      <TeamHeroSection onScrollToTeam={scrollToBOE} />

      {/* Team Sections */}
      <div className="bg-gradient-to-br from-[#0a0015] via-[#1a0033] to-[#000000]">
        <TeamSection 
          ref={boeSection}
          title="Board Of Executives" 
          items={boe} 
          className="boe-section-start" 
        />
        
        <TeamSection 
          title="Executives" 
          items={executives} 
          className="executives-section-start" 
        />
        
        <TeamSection 
          title="Office Bearers" 
          items={office_bearers} 
          className="office_bearers-section-start" 
        />
      </div>
    </div>
  );
};

export default Team;
