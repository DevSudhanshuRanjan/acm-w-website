// Gallery Performance Optimization Summary & Utilities
// Created: August 8, 2025
// Purpose: Document all performance optimizations implemented in the Gallery page

/**
 * PERFORMANCE OPTIMIZATIONS IMPLEMENTED
 * ====================================
 * 
 * 1. REACT PERFORMANCE PATTERNS
 * ------------------------------
 * - React.memo() for all components to prevent unnecessary re-renders
 * - useCallback() for event handlers to maintain referential equality
 * - useMemo() for expensive calculations and data transformations
 * - Lazy loading with React.Suspense for code splitting
 * - Optimized component displayNames for better debugging
 * 
 * 2. IMAGE OPTIMIZATION
 * ---------------------
 * - OptimizedImage component with lazy loading
 * - Intersection Observer for viewport-based loading
 * - Progressive image loading with placeholders
 * - Preload critical images with priority loading
 * - Content-visibility CSS for better rendering performance
 * 
 * 3. GPU ACCELERATION & CSS PERFORMANCE
 * ------------------------------------
 * - transform: translateZ(0) for GPU layer promotion
 * - will-change properties for animation optimization
 * - Reduced paint operations with composite layers
 * - Optimized animations using transform and opacity only
 * - Hardware-accelerated CSS filters and backdrop-blur
 * 
 * 4. ANIMATION PERFORMANCE
 * -----------------------
 * - Reduced particle count from 50 to 30 for better FPS
 * - Throttled animation loops with requestAnimationFrame
 * - FPS limiting (30fps) for consistent performance
 * - Optimized particle system with device pixel ratio
 * - Reduced animation complexity and duration
 * 
 * 5. EVENT HANDLING OPTIMIZATION
 * ------------------------------
 * - Throttled scroll and mouse events with RAF
 * - Passive event listeners for better scroll performance
 * - Debounced intersection observer callbacks
 * - Optimized touch and pointer event handling
 * 
 * 6. MEMORY MANAGEMENT
 * -------------------
 * - Proper cleanup of event listeners and observers
 * - Memoized data arrays to prevent recreation
 * - Optimized component unmounting and cleanup
 * - Reduced memory footprint with efficient data structures
 * 
 * 7. LOADING STRATEGIES
 * --------------------
 * - Progressive enhancement with skeleton loading
 * - Prioritized critical path rendering
 * - Chunked component loading with Suspense boundaries
 * - Fallback components for error boundaries
 * 
 * 8. BACKGROUND ANIMATIONS
 * -----------------------
 * - Gallery-themed background animation with symbols
 * - Optimized floating elements with reduced complexity
 * - GPU-accelerated background gradients
 * - Efficient particle system management
 * 
 * PERFORMANCE METRICS TARGETED:
 * ============================
 * - Lighthouse Performance Score: 90+
 * - First Contentful Paint (FCP): <1.5s
 * - Largest Contentful Paint (LCP): <2.5s
 * - Time to Interactive (TTI): <3.0s
 * - Cumulative Layout Shift (CLS): <0.1
 */

/**
 * Optimized image preloader for gallery images
 * @param {Array} images - Array of image objects with img property
 * @param {number} priority - Number of high-priority images to preload immediately
 */
export const preloadGalleryImages = (images, priority = 3) => {
  // Preload high-priority images immediately
  images.slice(0, priority).forEach(({ img, alt }) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = img;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });

  // Lazy preload remaining images when browser is idle
  if (window.requestIdleCallback) {
    window.requestIdleCallback(() => {
      images.slice(priority).forEach(({ img }) => {
        const image = new Image();
        image.src = img;
      });
    });
  }
};

/**
 * Intersection Observer for gallery sections
 * @param {Function} callback - Function to call when element intersects
 * @param {Object} options - Observer options
 */
export const createGalleryObserver = (callback, options = {}) => {
  const defaultOptions = {
    rootMargin: '50px 0px',
    threshold: 0.1,
    ...options
  };

  return new IntersectionObserver(callback, defaultOptions);
};

/**
 * Optimized scroll handler with throttling
 * @param {Function} callback - Function to call on scroll
 * @param {number} delay - Throttle delay in milliseconds
 */
export const createThrottledScrollHandler = (callback, delay = 16) => {
  let ticking = false;

  return () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        callback();
        ticking = false;
      });
      ticking = true;
    }
  };
};

/**
 * Debounced resize handler for responsive updates
 * @param {Function} callback - Function to call on resize
 * @param {number} delay - Debounce delay in milliseconds
 */
export const createDebouncedResizeHandler = (callback, delay = 250) => {
  let timeoutId;

  return () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(callback, delay);
  };
};

/**
 * Performance-optimized image component props
 * @param {string} src - Image source
 * @param {string} alt - Image alt text
 * @param {boolean} priority - Whether this is a priority image
 */
export const getOptimizedImageProps = (src, alt, priority = false) => ({
  src,
  alt,
  loading: priority ? 'eager' : 'lazy',
  decoding: 'async',
  ...(priority && {
    fetchPriority: 'high'
  })
});

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Get optimized animation duration based on user preferences
 * @param {number} duration - Default duration in milliseconds
 */
export const getAnimationDuration = (duration) => {
  return prefersReducedMotion() ? 0 : duration;
};

/**
 * Smooth scroll to element with performance optimization
 * @param {string} elementId - Target element ID
 * @param {Object} options - Scroll options
 */
export const smoothScrollToElement = (elementId, options = {}) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const defaultOptions = {
    behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    block: 'start',
    ...options
  };

  element.scrollIntoView(defaultOptions);
};

/**
 * Create a performance-optimized click handler
 * @param {Function} handler - Click handler function
 * @param {number} delay - Debounce delay for rapid clicks
 */
export const createOptimizedClickHandler = (handler, delay = 300) => {
  let lastClick = 0;

  return (event) => {
    const now = Date.now();
    if (now - lastClick >= delay) {
      lastClick = now;
      handler(event);
    }
  };
};

/**
 * Memory-efficient array chunking for large image sets
 * @param {Array} array - Array to chunk
 * @param {number} size - Chunk size
 */
export const chunkArray = (array, size) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

/**
 * Calculate optimal grid columns based on screen size
 * @param {number} containerWidth - Container width in pixels
 * @param {number} minItemWidth - Minimum item width in pixels
 * @param {number} gap - Gap between items in pixels
 */
export const calculateOptimalColumns = (containerWidth, minItemWidth = 280, gap = 24) => {
  const availableWidth = containerWidth - gap;
  const columns = Math.floor(availableWidth / (minItemWidth + gap));
  return Math.max(1, Math.min(6, columns));
};

/**
 * Preload critical CSS for gallery components
 */
export const preloadGalleryCriticalCSS = () => {
  const criticalCSS = `
    .gallery-card { 
      backdrop-filter: blur(12px);
      transform: translateZ(0);
    }
    .gallery-fade-in {
      animation: galleryFadeIn 0.8s ease-out forwards;
      will-change: transform, opacity;
    }
  `;

  const style = document.createElement('style');
  style.textContent = criticalCSS;
  document.head.appendChild(style);
};

/**
 * Initialize gallery performance optimizations
 */
export const initGalleryPerformance = () => {
  // Preload critical CSS
  preloadGalleryCriticalCSS();

  // Set up performance observer if available
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('Gallery LCP:', entry.startTime);
        }
      });
    });

    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }

  // Add will-change to body for smooth scrolling
  document.body.style.willChange = 'scroll-position';

  // Clean up on page unload
  window.addEventListener('beforeunload', () => {
    document.body.style.willChange = 'auto';
  });
};
