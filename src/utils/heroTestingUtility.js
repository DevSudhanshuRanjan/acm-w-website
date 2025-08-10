/**
 * Hero Sections Testing Utility
 * Run this in the browser console to test all hero sections
 */

const testHeroSections = () => {
  console.log('🚀 Testing Hero Sections Standardization...\n');

  // Test configuration for each page
  const pageTests = {
    about: {
      url: '/about',
      expectedScrollTarget: '#about-content',
      fallbackTargets: ['.about-content', '.mission-section'],
      ctaText: 'Explore Our Story'
    },
    contact: {
      url: '/contact', 
      expectedScrollTarget: '#contact-form',
      fallbackTargets: ['.contact-form', '.contact-section'],
      ctaText: 'Start the Conversation'
    },
    gallery: {
      url: '/gallery',
      expectedScrollTarget: '#gallery-content',
      fallbackTargets: ['.gallery-container', '.gallery-masonry'],
      ctaText: 'Explore Our Journey'
    },
    team: {
      url: '/team',
      expectedScrollTarget: '#team-main-content',
      fallbackTargets: ['.boe-section-start', '.team-sections-container'],
      ctaText: 'Meet Our Team'
    }
  };

  // Function to test a single page
  const testPage = (pageName, config) => {
    console.log(`\n📄 Testing ${pageName.toUpperCase()} page:`);
    
    // Navigate to page (in a real test, you'd actually navigate)
    console.log(`   URL: ${config.url}`);
    
    // Check if primary scroll target exists
    const primaryTarget = document.querySelector(config.expectedScrollTarget);
    console.log(`   ✅ Primary target (${config.expectedScrollTarget}): ${primaryTarget ? 'Found' : 'Not found'}`);
    
    // Check fallback targets
    const fallbackResults = config.fallbackTargets.map(selector => {
      const element = document.querySelector(selector);
      return { selector, found: !!element };
    });
    
    console.log(`   📋 Fallback targets:`);
    fallbackResults.forEach(result => {
      console.log(`      ${result.found ? '✅' : '❌'} ${result.selector}`);
    });
    
    // Check CTA button text (would need to be on the actual page)
    console.log(`   🔘 Expected CTA text: "${config.ctaText}"`);
    
    return {
      page: pageName,
      primaryTargetExists: !!primaryTarget,
      fallbackTargetsAvailable: fallbackResults.filter(r => r.found).length,
      totalFallbacks: fallbackResults.length
    };
  };

  // Run tests for all pages
  const results = Object.entries(pageTests).map(([pageName, config]) => 
    testPage(pageName, config)
  );

  // Summary
  console.log(`\n📊 SUMMARY:`);
  console.log(`   Pages tested: ${results.length}`);
  console.log(`   Pages with primary targets: ${results.filter(r => r.primaryTargetExists).length}`);
  console.log(`   Average fallback coverage: ${(results.reduce((sum, r) => sum + r.fallbackTargetsAvailable, 0) / results.length).toFixed(1)}`);

  return results;
};

// Function to test current page's hero section
const testCurrentPageHero = () => {
  console.log('🎯 Testing current page hero section...\n');
  
  // Find hero section
  const heroSection = document.querySelector('[class*="hero"]');
  if (!heroSection) {
    console.log('❌ No hero section found on current page');
    return false;
  }
  
  console.log('✅ Hero section found');
  
  // Find CTA button
  const ctaButton = heroSection.querySelector('button');
  if (ctaButton) {
    console.log(`✅ CTA button found with text: "${ctaButton.textContent.trim()}"`);
  } else {
    console.log('❌ CTA button not found');
  }
  
  // Find scroll indicator
  const scrollIndicator = heroSection.querySelector('[class*="bounce"]');
  if (scrollIndicator) {
    console.log('✅ Scroll indicator found');
  } else {
    console.log('❌ Scroll indicator not found');
  }
  
  // Test scroll functionality
  if (ctaButton) {
    console.log('\n🧪 Testing scroll functionality...');
    console.log('💡 Click the CTA button to test scroll behavior');
    
    // Add temporary click listener for testing
    const testClickHandler = (event) => {
      event.preventDefault();
      console.log('🔄 CTA button clicked - checking scroll behavior...');
      
      setTimeout(() => {
        console.log(`📍 Current scroll position: ${window.pageYOffset}px`);
      }, 1000);
      
      ctaButton.removeEventListener('click', testClickHandler);
    };
    
    ctaButton.addEventListener('click', testClickHandler);
  }
  
  return true;
};

// Export functions for console use
window.testHeroSections = testHeroSections;
window.testCurrentPageHero = testCurrentPageHero;

console.log('🛠️ Hero testing utilities loaded!');
console.log('📝 Available functions:');
console.log('   - testHeroSections(): Test all pages');  
console.log('   - testCurrentPageHero(): Test current page only');
console.log('\n💡 Run testCurrentPageHero() on each page to verify behavior');
