/**
 * Gallery Optimization Test Utilities
 * Use these in browser console to test and debug gallery loading
 */

// Test 1: Check loading strategy
export function testLoadingStrategy() {
  const { getLoadingStrategy } = require('./galleryImageLoader');
  const strategy = getLoadingStrategy();
  
  console.group('📊 Loading Strategy Test');
  console.log('Batch Size:', strategy.batchSize);
  console.log('Batch Delay:', strategy.batchDelay + 'ms');
  console.log('Preload Distance:', strategy.preloadDistance);
  console.log('Use Progressive:', strategy.useProgressive);
  console.log('Enable Preload:', strategy.enablePreload);
  console.log('\n🖥️ Device Capabilities:');
  console.log('Network:', strategy.capabilities.isFastNetwork ? 'Fast' : 
              strategy.capabilities.isSlowNetwork ? 'Slow' : 'Normal');
  console.log('Memory:', strategy.capabilities.isLowMemory ? 'Low' : 'Normal');
  console.log('Device:', strategy.capabilities.isMobile ? 'Mobile' : 'Desktop');
  console.log('WebP Support:', strategy.capabilities.supportsWebP ? 'Yes' : 'No');
  console.groupEnd();
  
  return strategy;
}

// Test 2: Measure image load time
export function measureImageLoadTime(imageUrl) {
  console.log(`⏱️ Measuring load time for: ${imageUrl}`);
  const startTime = performance.now();
  
  const img = new Image();
  img.onload = () => {
    const endTime = performance.now();
    const loadTime = (endTime - startTime).toFixed(2);
    console.log(`✅ Image loaded in ${loadTime}ms`);
  };
  img.onerror = () => {
    console.error('❌ Failed to load image');
  };
  img.src = imageUrl;
}

// Test 3: Simulate progressive loading
export async function testProgressiveLoad(images) {
  const { ProgressiveImageLoader } = require('./galleryImageLoader');
  
  console.log('🚀 Starting progressive load test...');
  console.log(`📦 Total images: ${images.length}`);
  
  const loader = new ProgressiveImageLoader(images, {
    onProgress: (loaded, total) => {
      const percent = Math.round((loaded / total) * 100);
      console.log(`📈 Progress: ${loaded}/${total} (${percent}%)`);
    },
    onComplete: () => {
      console.log('✅ All images loaded!');
    }
  });
  
  await loader.start();
}

// Test 4: Check browser capabilities
export function checkBrowserCapabilities() {
  console.group('🌐 Browser Capabilities');
  
  // Loading attribute
  console.log('Native lazy loading:', 'loading' in HTMLImageElement.prototype ? '✅' : '❌');
  
  // Decoding attribute
  console.log('Async decoding:', 'decoding' in HTMLImageElement.prototype ? '✅' : '❌');
  
  // Intersection Observer
  console.log('Intersection Observer:', 'IntersectionObserver' in window ? '✅' : '❌');
  
  // Network Information API
  const hasNetworkInfo = 'connection' in navigator || 'mozConnection' in navigator || 'webkitConnection' in navigator;
  console.log('Network Information API:', hasNetworkInfo ? '✅' : '❌');
  
  // Device Memory
  console.log('Device Memory API:', 'deviceMemory' in navigator ? '✅' : '❌');
  if ('deviceMemory' in navigator) {
    console.log('  Device Memory:', navigator.deviceMemory + 'GB');
  }
  
  // Connection info
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn) {
    console.log('  Connection Type:', conn.effectiveType);
    console.log('  Save Data:', conn.saveData ? 'Enabled' : 'Disabled');
  }
  
  console.groupEnd();
}

// Test 5: Performance monitoring
export function startPerformanceMonitoring() {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.initiatorType === 'img') {
        console.log(`🖼️ Image loaded: ${entry.name}`);
        console.log(`  Duration: ${entry.duration.toFixed(2)}ms`);
        console.log(`  Size: ${entry.transferSize} bytes`);
      }
    }
  });
  
  observer.observe({ entryTypes: ['resource'] });
  
  console.log('📊 Performance monitoring started');
  console.log('Images will be logged as they load');
  
  return observer;
}

// Test 6: Memory usage check
export function checkMemoryUsage() {
  if (performance.memory) {
    const used = (performance.memory.usedJSHeapSize / 1048576).toFixed(2);
    const total = (performance.memory.totalJSHeapSize / 1048576).toFixed(2);
    const limit = (performance.memory.jsHeapSizeLimit / 1048576).toFixed(2);
    
    console.group('💾 Memory Usage');
    console.log(`Used: ${used} MB`);
    console.log(`Total: ${total} MB`);
    console.log(`Limit: ${limit} MB`);
    console.log(`Usage: ${((used / limit) * 100).toFixed(1)}%`);
    console.groupEnd();
  } else {
    console.warn('⚠️ Memory API not available in this browser');
  }
}

// Test 7: Run all tests
export function runAllTests(images) {
  console.clear();
  console.log('🧪 Running Gallery Optimization Tests\n');
  
  checkBrowserCapabilities();
  testLoadingStrategy();
  checkMemoryUsage();
  
  console.log('\n📋 Test Summary:');
  console.log('✅ All basic tests completed');
  console.log('💡 To test progressive loading, run: testProgressiveLoad(images)');
  console.log('💡 To monitor performance, run: startPerformanceMonitoring()');
}

// Make functions available in window for console access
if (typeof window !== 'undefined') {
  window.galleryTests = {
    testLoadingStrategy,
    measureImageLoadTime,
    testProgressiveLoad,
    checkBrowserCapabilities,
    startPerformanceMonitoring,
    checkMemoryUsage,
    runAllTests
  };
  
  console.log('🧪 Gallery test utilities loaded!');
  console.log('💡 Access via: window.galleryTests');
  console.log('📖 Example: window.galleryTests.runAllTests()');
}

export default {
  testLoadingStrategy,
  measureImageLoadTime,
  testProgressiveLoad,
  checkBrowserCapabilities,
  startPerformanceMonitoring,
  checkMemoryUsage,
  runAllTests
};
