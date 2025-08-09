import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

const root = createRoot(container);

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
)

// Wrap in try-catch to handle preloader errors gracefully
try {
  import('./utils/imagePreloader').then(({ preloadCriticalImages, preloadSecondaryImages }) => {
    // Preload critical images immediately
    preloadCriticalImages();
    
    // Preload secondary images after initial render
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(() => {
        preloadSecondaryImages();
      }, { timeout: 2000 });
    } else {
      // Fallback for browsers that don't support requestIdleCallback
      setTimeout(() => {
        preloadSecondaryImages();
      }, 2000);
    }
  }).catch(error => {
    console.warn('Image preloader failed to load:', error);
  });
} catch (error) {
  console.warn('Image preloader module failed to import:', error);
}
