// Scroll optimization utilities for better performance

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
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '50px',
    ...options
  };

  return new IntersectionObserver(
    throttle((entries) => {
      entries.forEach(entry => callback(entry));
    }, 100), // Throttle to 100ms
    defaultOptions
  );
};

// GPU acceleration helper
export const enableGPUAcceleration = (element) => {
  if (element && element.style) {
    element.style.transform = 'translate3d(0, 0, 0)';
    element.style.willChange = 'transform';
  }
};

// Check if device prefers reduced motion
export const prefersReducedMotion = () => {
  return window.matchMedia && 
         window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Optimize animations based on device capabilities
export const getOptimizedAnimationDuration = (baseDuration = 300) => {
  // Reduce animation duration on lower-end devices
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
  
  if (prefersReducedMotion()) return 0;
  if (isMobile || isLowEnd) return Math.max(baseDuration * 0.7, 150);
  
  return baseDuration;
};
