/**
 * Mobile-specific gallery optimizations
 * Handles device detection, adaptive loading, and performance optimizations for mobile devices
 */

// Comprehensive device detection
export const getDeviceInfo = () => {
  const userAgent = navigator.userAgent;
  const viewport = {
    width: window.innerWidth,
    height: window.innerHeight,
    ratio: window.devicePixelRatio || 1
  };
  
  const isMobile = viewport.width <= 768;
  const isTablet = viewport.width > 768 && viewport.width <= 1024;
  const isDesktop = viewport.width > 1024;
  
  // Performance indicators
  const hardwareConcurrency = navigator.hardwareConcurrency || 4;
  const deviceMemory = navigator.deviceMemory || 4;
  const isLowEndDevice = hardwareConcurrency <= 4 && deviceMemory <= 4;
  
  // Network information
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const effectiveType = connection?.effectiveType || '4g';
  const isSlowConnection = ['slow-2g', '2g', '3g'].includes(effectiveType);
  const saveData = connection?.saveData || false;
  
  // Touch capabilities
  const hasTouchSupport = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  // Battery status (if available)
  const isLowBattery = navigator.getBattery ? 
    navigator.getBattery().then(battery => battery.level < 0.2) : 
    Promise.resolve(false);
  
  return {
    viewport,
    isMobile,
    isTablet,
    isDesktop,
    isLowEndDevice,
    isSlowConnection,
    saveData,
    hasTouchSupport,
    hardwareConcurrency,
    deviceMemory,
    effectiveType,
    isLowBattery
  };
};

// Adaptive image quality based on device capabilities
export const getOptimalImageConfig = (deviceInfo) => {
  const { isMobile, isTablet, isLowEndDevice, isSlowConnection, saveData, viewport } = deviceInfo;
  
  let quality = 85; // Default quality
  let maxWidth = 1200; // Default max width
  let format = 'webp'; // Preferred format
  
  // Adjust based on device type
  if (isMobile) {
    maxWidth = Math.min(viewport.width * viewport.ratio, 800);
    quality = isLowEndDevice || isSlowConnection ? 60 : 75;
  } else if (isTablet) {
    maxWidth = Math.min(viewport.width * viewport.ratio, 1000);
    quality = isLowEndDevice ? 70 : 80;
  }
  
  // Further reduce quality for slow connections or data saver mode
  if (isSlowConnection || saveData) {
    quality = Math.max(quality - 15, 40);
  }
  
  // Fallback format for older devices
  if (isLowEndDevice) {
    format = 'jpeg';
  }
  
  return { quality, maxWidth, format };
};

// Progressive loading strategy
export class MobileGalleryLoader {
  constructor() {
    this.deviceInfo = getDeviceInfo();
    this.imageConfig = getOptimalImageConfig(this.deviceInfo);
    this.loadedImages = new Set();
    this.priorityQueue = [];
    this.backgroundQueue = [];
    this.isLoading = false;
  }
  
  // Add image to appropriate queue based on priority
  queueImage(imageUrl, priority = 'normal') {
    if (this.loadedImages.has(imageUrl)) {
      return Promise.resolve(imageUrl);
    }
    
    const loadPromise = this.createImageLoadPromise(imageUrl);
    
    if (priority === 'high') {
      this.priorityQueue.push({ url: imageUrl, promise: loadPromise });
    } else {
      this.backgroundQueue.push({ url: imageUrl, promise: loadPromise });
    }
    
    this.processQueue();
    return loadPromise;
  }
  
  // Create optimized image load promise
  createImageLoadPromise(imageUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const { isSlowConnection, isLowEndDevice } = this.deviceInfo;
      
      // Set timeout based on connection speed
      const timeout = isSlowConnection ? 15000 : isLowEndDevice ? 10000 : 5000;
      const timeoutId = setTimeout(() => {
        reject(new Error(`Image load timeout: ${imageUrl}`));
      }, timeout);
      
      img.onload = () => {
        clearTimeout(timeoutId);
        this.loadedImages.add(imageUrl);
        resolve(imageUrl);
      };
      
      img.onerror = () => {
        clearTimeout(timeoutId);
        reject(new Error(`Failed to load image: ${imageUrl}`));
      };
      
      // Apply optimizations
      img.decoding = 'async';
      img.loading = 'lazy';
      
      // Use optimized URL
      img.src = this.getOptimizedImageUrl(imageUrl);
    });
  }
  
  // Process image loading queue
  async processQueue() {
    if (this.isLoading) return;
    this.isLoading = true;
    
    try {
      // Process high priority images first
      while (this.priorityQueue.length > 0) {
        const batch = this.priorityQueue.splice(0, this.deviceInfo.isMobile ? 2 : 4);
        await Promise.allSettled(batch.map(item => item.promise));
        
        // Small delay between batches
        await this.delay(50);
      }
      
      // Process background images
      while (this.backgroundQueue.length > 0) {
        const batchSize = this.deviceInfo.isLowEndDevice ? 1 : this.deviceInfo.isMobile ? 2 : 3;
        const batch = this.backgroundQueue.splice(0, batchSize);
        
        await Promise.allSettled(batch.map(item => item.promise));
        
        // Longer delay for background loading
        await this.delay(this.deviceInfo.isSlowConnection ? 500 : 200);
      }
    } finally {
      this.isLoading = false;
    }
  }
  
  // Get optimized image URL based on device
  getOptimizedImageUrl(originalUrl) {
    const { quality, maxWidth, format } = this.imageConfig;
    const { isMobile, isTablet, saveData } = this.deviceInfo;
    
    // Simple optimization - in a real app, you'd have a proper image service
    let optimizedUrl = originalUrl;
    
    if (isMobile) {
      optimizedUrl = originalUrl.replace(/\.(jpg|jpeg|png|webp)$/i, `_mobile_${maxWidth}w_q${quality}.$1`);
    } else if (isTablet) {
      optimizedUrl = originalUrl.replace(/\.(jpg|jpeg|png|webp)$/i, `_tablet_${maxWidth}w_q${quality}.$1`);
    }
    
    // For data saver mode, use extra compression
    if (saveData) {
      optimizedUrl = optimizedUrl.replace(/q\d+/, `q${Math.max(quality - 10, 30)}`);
    }
    
    return optimizedUrl;
  }
  
  // Utility delay function
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  // Prefetch visible images
  prefetchVisibleImages(imageElements) {
    const { isMobile } = this.deviceInfo;
    const threshold = isMobile ? 0.1 : 0.05;
    
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target;
              const src = img.dataset.src || img.src;
              if (src) {
                this.queueImage(src, 'high');
                observer.unobserve(img);
              }
            }
          });
        },
        {
          threshold,
          rootMargin: isMobile ? '50px' : '100px'
        }
      );
      
      imageElements.forEach(img => observer.observe(img));
      return observer;
    }
    
    return null;
  }
}

// Touch-optimized gallery gestures
export class TouchGalleryHandler {
  constructor(element) {
    this.element = element;
    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.currentY = 0;
    this.isScrolling = false;
    this.threshold = 50; // Minimum distance for swipe
    
    this.bindEvents();
  }
  
  bindEvents() {
    if (!this.element) return;
    
    this.element.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
    this.element.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
    this.element.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });
  }
  
  handleTouchStart(e) {
    this.startX = e.touches[0].clientX;
    this.startY = e.touches[0].clientY;
    this.isScrolling = false;
  }
  
  handleTouchMove(e) {
    if (!this.startX || !this.startY) return;
    
    this.currentX = e.touches[0].clientX;
    this.currentY = e.touches[0].clientY;
    
    const diffX = Math.abs(this.currentX - this.startX);
    const diffY = Math.abs(this.currentY - this.startY);
    
    // Determine if this is a vertical scroll or horizontal swipe
    if (!this.isScrolling) {
      this.isScrolling = diffY > diffX;
    }
    
    // If it's a horizontal swipe, prevent default to avoid conflicts
    if (!this.isScrolling && diffX > 10) {
      e.preventDefault();
    }
  }
  
  handleTouchEnd(e) {
    if (!this.startX || !this.startY) return;
    
    const diffX = this.currentX - this.startX;
    const diffY = this.currentY - this.startY;
    
    // Only trigger swipe if it's not a scroll and meets threshold
    if (!this.isScrolling && Math.abs(diffX) > this.threshold) {
      const direction = diffX > 0 ? 'right' : 'left';
      this.onSwipe(direction);
    }
    
    // Reset values
    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.currentY = 0;
    this.isScrolling = false;
  }
  
  onSwipe(direction) {
    // Override this method to handle swipe actions
    console.log(`Swiped ${direction}`);
  }
  
  destroy() {
    if (this.element) {
      this.element.removeEventListener('touchstart', this.handleTouchStart);
      this.element.removeEventListener('touchmove', this.handleTouchMove);
      this.element.removeEventListener('touchend', this.handleTouchEnd);
    }
  }
}

// Performance monitoring for mobile
export class MobilePerformanceMonitor {
  constructor() {
    this.metrics = {
      imageLoadTimes: [],
      scrollPerformance: [],
      touchResponsiveness: []
    };
    this.startTime = performance.now();
  }
  
  trackImageLoad(imageUrl, startTime, endTime) {
    const loadTime = endTime - startTime;
    this.metrics.imageLoadTimes.push({
      url: imageUrl,
      loadTime,
      timestamp: Date.now()
    });
    
    // Log slow loading images
    if (loadTime > 3000) {
      console.warn(`Slow image load: ${imageUrl} took ${loadTime}ms`);
    }
  }
  
  trackScrollPerformance() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.entryType === 'measure' && entry.name.includes('scroll')) {
            this.metrics.scrollPerformance.push(entry.duration);
          }
        });
      });
      
      observer.observe({ entryTypes: ['measure'] });
      return observer;
    }
    
    return null;
  }
  
  getPerformanceReport() {
    const avgImageLoadTime = this.metrics.imageLoadTimes.reduce((sum, metric) => sum + metric.loadTime, 0) / this.metrics.imageLoadTimes.length;
    const avgScrollTime = this.metrics.scrollPerformance.reduce((sum, time) => sum + time, 0) / this.metrics.scrollPerformance.length;
    
    return {
      totalRuntime: performance.now() - this.startTime,
      averageImageLoadTime: avgImageLoadTime || 0,
      averageScrollTime: avgScrollTime || 0,
      totalImagesLoaded: this.metrics.imageLoadTimes.length
    };
  }
}

// Export instances for use in components
export const mobileGalleryLoader = new MobileGalleryLoader();
export const mobilePerformanceMonitor = new MobilePerformanceMonitor();
