import React, { useRef, useEffect, useState } from "react";
import TeamHeroSection from "../components/team/TeamHeroSection";
import TeamSection from "../components/team/TeamSection";
import { boe, executives, office_bearers } from "../data/teamData";
import { ViewportOptimizedSection } from "../utils/performanceUtils.jsx";
import { preloadImages, getLoadingStrategy } from "../utils/imageOptimization";

const Team = () => {
  const heroSectionRef = useRef(null);
  const boeSection = useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isComponentMounted, setIsComponentMounted] = useState(false);

  // Set component as mounted
  useEffect(() => {
    setIsComponentMounted(true);
    return () => setIsComponentMounted(false);
  }, []);

  // Preload critical images on component mount
  useEffect(() => {
    if (!isComponentMounted) return;
    
    let isMounted = true;
    
    const loadImages = async () => {
      try {
        const loadingStrategy = getLoadingStrategy();
        
        if (!isMounted || !isComponentMounted) return;
        
        // Preload all BOE images immediately (they're shown first)
        const boeImages = boe.slice(0, 6).map(member => member.image);
        preloadImages(boeImages, {
          priority: true,
          sizes: '(max-width: 768px) 100vw, 300px',
          fetchPriority: 'high'
        });

        // Preload executives images with slight delay
        setTimeout(() => {
          if (!isMounted || !isComponentMounted) return;
          const executiveImages = executives.slice(0, 4).map(member => member.image);
          preloadImages(executiveImages, {
            priority: false,
            sizes: '(max-width: 768px) 100vw, 300px',
            fetchPriority: 'auto'
          });
        }, 500);

        // Preload office bearers images with more delay
        setTimeout(() => {
          if (!isMounted || !isComponentMounted) return;
          const officeBearerImages = office_bearers.slice(0, 4).map(member => member.image);
          preloadImages(officeBearerImages, {
            priority: false,
            sizes: '(max-width: 768px) 100vw, 300px',
            fetchPriority: 'low'
          });
        }, 1000);
      } catch (error) {
        console.warn('Failed to preload images:', error);
      }
    };

    loadImages();

    return () => {
      isMounted = false;
    };
  }, [isComponentMounted]);

  // Debounced scroll handler to prevent infinite loops
  useEffect(() => {
    let scrollTimeout;
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Only update if scroll position actually changed
      if (Math.abs(currentScrollY - lastScrollY) > 10) {
        setIsScrolling(true);
        lastScrollY = currentScrollY;
        
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          setIsScrolling(false);
        }, 200);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const scrollToBOE = React.useCallback(() => {
    if (isScrolling) return; // Prevent scroll if already scrolling
    
    setIsScrolling(true);
    
    // Use requestAnimationFrame for smoother scrolling
    requestAnimationFrame(() => {
      if (boeSection.current) {
        boeSection.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
    
    setTimeout(() => setIsScrolling(false), 1500);
  }, [isScrolling]);

  return (
    <div className="team-page-container">
      {/* Hero Section */}
      <div ref={heroSectionRef} className="hero-section bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] min-h-screen text-white" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
        <TeamHeroSection onScrollToTeam={scrollToBOE} />
      </div>

      {/* Team Sections */}
      <div id="team-content" className="team-sections-container bg-gradient-to-br from-[#0a0015] via-[#1a0033] to-[#000000]">
        <ViewportOptimizedSection fallbackHeight="800px">
          <TeamSection 
            ref={boeSection}
            title="Board Of Executives" 
            items={boe} 
            className="boe-section-start" 
          />
        </ViewportOptimizedSection>
        
        <ViewportOptimizedSection fallbackHeight="800px">
          <TeamSection 
            title="Executives" 
            items={executives} 
            className="executives-section-start" 
          />
        </ViewportOptimizedSection>
        
        <ViewportOptimizedSection fallbackHeight="800px">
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
