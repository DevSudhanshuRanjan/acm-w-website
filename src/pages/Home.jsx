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

// Prefetch function for components
const prefetchComponent = (path) => {
  const componentPromise = import(path);
  // Start loading but don't wait for it
  componentPromise.catch(() => {}); // Ignore any errors during prefetch
};

// Eager load HeroSection for fastest initial render
const HeroSection = lazy(() => 
  import('../components/home/HeroSection').then(module => {
    // Preload images used in HeroSection
    const images = Array.from(document.querySelectorAll('img')).map(img => img.src);
    return Promise.all(images.map(src => {
      const img = new Image();
      img.src = src;
      return new Promise(resolve => img.onload = resolve);
    })).then(() => module);
  })
);

// Lazy load other sections with priority levels
const AboutSection = lazy(() => 
  new Promise(resolve => {
    // Load About section after main content is visible
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            import('../components/home/AboutSection').then(resolve);
            observer.disconnect();
          }
        },
        { rootMargin: '100px' }
      );
      observer.observe(document.body);
    } else {
      // Fallback for browsers without IntersectionObserver
      setTimeout(() => import('../components/home/AboutSection').then(resolve), 200);
    }
  })
);

const InitiativesSection = lazy(() => 
  new Promise(resolve => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => 
        import('../components/home/InitiativesSection').then(resolve)
      );
    } else {
      setTimeout(() => 
        import('../components/home/InitiativesSection').then(resolve), 400
      );
    }
  })
);

const AchievementsSection = lazy(() => 
  new Promise(resolve => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => 
        import('../components/home/AchievementsSection').then(resolve),
        { timeout: 1000 }
      );
    } else {
      setTimeout(() => 
        import('../components/home/AchievementsSection').then(resolve), 600
      );
    }
  })
);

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

    // Preload remaining components based on network speed
    if ('connection' in navigator) {
      const connection = navigator.connection;
      if (connection.effectiveType === '4g' && !connection.saveData) {
        // Fast connection - preload all
        requestIdleCallback(() => {
          prefetchComponent('../components/home/AboutSection');
          prefetchComponent('../components/home/InitiativesSection');
          prefetchComponent('../components/home/AchievementsSection');
        });
      } else {
        // Slower connection - load on demand
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const section = entry.target.getAttribute('data-section');
                if (section) {
                  prefetchComponent(`../components/home/${section}`);
                }
              }
            });
          },
          { rootMargin: '50px' }
        );

        document.querySelectorAll('[data-section]').forEach(el => observer.observe(el));
      }
    }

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
          <div className="min-h-screen bg-gradient-to-br from-[#1a0033]/20 via-[#0d1b2a]/20 to-[#000000]/20" />
        }>
          <AchievementsSection />
        </Suspense>
      </div>
    </div>
  );
};

export default Home;
            