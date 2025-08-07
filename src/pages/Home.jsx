import { Suspense, lazy, useEffect } from 'react';
import "./Home.css";

// Add performance optimized styles
const style = document.createElement('style');
style.textContent = `
  .home-container {
    content-visibility: auto;
    contain-intrinsic-size: 1px 5000px;
  }
  [data-section] {
    content-visibility: auto;
    contain-intrinsic-size: 1px 800px;
    will-change: transform;
  }
`;
document.head.appendChild(style);

// Eager load HeroSection for fastest initial render
const HeroSection = lazy(() => import('../components/home/HeroSection'));

// Lazy load other sections
const AboutSection = lazy(() => import('../components/home/AboutSection'));
const InitiativesSection = lazy(() => import('../components/home/InitiativesSection'));
const TestimonialsSection = lazy(() => import('../components/home/TestimonialsSection'));
const AchievementsSection = lazy(() => import('../components/home/AchievementsSection'));

// Loading fallback component
const SectionFallback = () => (
  <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000]">
    <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse rounded-full"></div>
  </div>
);

// Home component definition
const Home = () => {
  useEffect(() => {
    // Remove loading indicator after initial paint
    const timer = setTimeout(() => {
      document.body.style.opacity = '1';
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-container">
      <Suspense fallback={<SectionFallback />}>
        <HeroSection />
      </Suspense>
      
      <div data-section="AboutSection">
        <Suspense fallback={
          <div className="min-h-screen bg-gradient-to-br from-[#1a0033]/50 via-[#0d1b2a]/50 to-[#000000]/50" />
        }>
          <AboutSection />
        </Suspense>
      </div>

      <div data-section="InitiativesSection">
        <Suspense fallback={
          <div className="min-h-screen bg-gradient-to-br from-[#1a0033]/30 via-[#0d1b2a]/30 to-[#000000]/30" />
        }>
          <InitiativesSection />
        </Suspense>
      </div>

      <div data-section="AchievementsSection">
        <Suspense fallback={
          <div className="min-h-screen bg-gradient-to-br from-[#1a0033]/25 via-[#0d1b2a]/25 to-[#000000]/25" />
        }>
          <AchievementsSection />
        </Suspense>
      </div>

      <div data-section="TestimonialsSection">
        <Suspense fallback={
          <div className="min-h-screen bg-gradient-to-br from-[#1a0033]/20 via-[#0d1b2a]/20 to-[#000000]/20" />
        }>
          <TestimonialsSection />
        </Suspense>
      </div>
    </div>
  );
};

export default Home;
            