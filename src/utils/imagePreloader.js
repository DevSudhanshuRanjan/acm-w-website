// Critical image preloader for immediate loading
// This should be called as early as possible in the app lifecycle

import { boe } from '../data/teamData';

/**
 * Preload critical team images immediately
 * Call this function as early as possible in your app
 */
export const preloadCriticalImages = () => {
  // Get first 6 BOE images (most likely to be seen first)
  const criticalImages = boe.slice(0, 6).map(member => member.image);
  
  criticalImages.forEach((src, index) => {
    // Create preload link
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = src;
    link.as = 'image';
    link.fetchPriority = index < 3 ? 'high' : 'auto';
    link.setAttribute('imagesizes', '(max-width: 768px) 100vw, 300px');
    
    // Insert at the beginning of head for highest priority
    document.head.insertBefore(link, document.head.firstChild);
  });

  // Also preload using Image constructor for browsers that don't support preload
  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });
};

/**
 * Preload images in background after initial render
 */
export const preloadSecondaryImages = () => {
  const secondaryImages = [
    ...boe.slice(6).map(member => member.image),
    // Add other image sets as needed
  ];

  // Load in batches to avoid overwhelming the browser
  const batchSize = 3;
  let currentBatch = 0;

  const loadBatch = () => {
    const start = currentBatch * batchSize;
    const end = start + batchSize;
    const batch = secondaryImages.slice(start, end);

    batch.forEach(src => {
      const img = new Image();
      img.src = src;
    });

    currentBatch++;
    if (end < secondaryImages.length) {
      // Load next batch after a short delay
      setTimeout(loadBatch, 200);
    }
  };

  // Start loading after a delay to avoid interfering with critical resources
  setTimeout(loadBatch, 1000);
};
