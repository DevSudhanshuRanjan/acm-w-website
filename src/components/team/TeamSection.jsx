import React, { forwardRef } from "react";
import SplitText from "../SplitText";
import ChromaGrid from "../ChromaGrid";

const TeamSection = forwardRef(({ title, items, className = "" }, ref) => {
  return (
    <div ref={ref} className={`section-start bg-gradient-to-br from-[#0a0015] via-[#1a0033] to-[#000000] ${className}`} style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      <div className="section-text w-full flex items-center justify-center h-[20vh]">
        <SplitText
          text={title}
          className="text-white text-4xl md:text-6xl font-semibold"
          style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
        />
      </div>
      <div className="cards-container">
        <div className="h-full relative">
          <ChromaGrid
            items={items}
            radius={250}
            damping={0.45}
            fadeOut={0.6}
            ease="power1.out"
          />
        </div>
      </div>
    </div>
  );
});

TeamSection.displayName = 'TeamSection';

export default TeamSection;
