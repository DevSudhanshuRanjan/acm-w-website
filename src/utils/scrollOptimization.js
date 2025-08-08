// Scroll optimization utilities for better performance

// Optimized throttle with RAF for smoother scrolling
export const throttleRAF = (func) => {
  let ticking = false;
  return function(...args) {
    if (!ticking) {
      requestAnimationFrame(() => {
        func.apply(this, args);
        ticking = false;
      });
      ticking = true;
    }
  };
};

// Throttle function to limit scroll event frequency
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Debounce function for reducing unnecessary re-renders
export const debounce = (func, delay) => {
  let timeoutId;
  return function() {
    const args = arguments;
    const context = this;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(context, args), delay);
  };
};

// Enhanced IntersectionObserver with performance optimizations
export const createOptimizedObserver = (callback, options = {}) => {
  const { isMobile } = getDevicePerformance();
  
  const defaultOptions = {
    threshold: isMobile ? 0.05 : 0.1, // Lower threshold for mobile
    rootMargin: isMobile ? '50px' : '100px', // Smaller root margin for mobile
    ...options
  };

  return new IntersectionObserver(
    throttle((entries) => {
      entries.forEach(entry => callback(entry));
    }, isMobile ? 100 : 50), // Higher throttle for mobile
    defaultOptions
  );
};

// GPU acceleration helper
export const enableGPUAcceleration = (element) => {
  if (element && element.style) {
    element.style.transform = 'translate3d(0, 0, 0)';
    element.style.willChange = 'transform';
    element.style.backfaceVisibility = 'hidden';
  }
};

// Check if device prefers reduced motion
export const prefersReducedMotion = () => {
  return window.matchMedia && 
         window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Performance-aware device detection
export const getDevicePerformance = () => {
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const isSlowConnection = navigator.connection && navigator.connection.effectiveType && 
                          ['slow-2g', '2g'].includes(navigator.connection.effectiveType);
  
  return {
    isMobile,
    isLowEnd,
    isSlowConnection,
    isHighPerformance: !isMobile && !isLowEnd && !isSlowConnection
  };
};

// Optimize animations based on device capabilities
export const getOptimizedAnimationDuration = (baseDuration = 300) => {
  const { isMobile, isLowEnd, isSlowConnection } = getDevicePerformance();
  
  if (prefersReducedMotion()) return 0;
  if (isSlowConnection) return Math.max(baseDuration * 0.5, 100);
  if (isMobile || isLowEnd) return Math.max(baseDuration * 0.7, 150);
  
  return baseDuration;
};

// Smart animation controller
export const createAnimationController = () => {
  let activeAnimations = new Set();
  let isScrolling = false;
  let scrollTimeout = null;
  
  // Pause animations during scroll
  const handleScroll = throttleRAF(() => {
    if (!isScrolling) {
      isScrolling = true;
      // Pause heavy animations during scroll
      activeAnimations.forEach(animation => {
        if (animation.pause && typeof animation.pause === 'function') {
          animation.pause();
        }
      });
    }
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      isScrolling = false;
      // Resume animations after scroll
      activeAnimations.forEach(animation => {
        if (animation.resume && typeof animation.resume === 'function') {
          animation.resume();
        }
      });
    }, 150);
  });
  
  // Add passive scroll listener
  window.addEventListener('scroll', handleScroll, { passive: true });
  
  return {
    register: (animation) => activeAnimations.add(animation),
    unregister: (animation) => activeAnimations.delete(animation),
    isScrolling: () => isScrolling,
    cleanup: () => {
      window.removeEventListener('scroll', handleScroll);
      activeAnimations.clear();
    }
  };
};

// Viewport-based animation trigger
export const createViewportTrigger = (element, callback, options = {}) => {
  const observer = createOptimizedObserver((entry) => {
    if (entry.isIntersecting) {
      callback(true);
    } else if (options.triggerOnExit) {
      callback(false);
    }
  }, {
    threshold: options.threshold || 0.1,
    rootMargin: options.rootMargin || '50px'
  });
  
  if (element) {
    observer.observe(element);
  }
  
  return () => observer.disconnect();
};
