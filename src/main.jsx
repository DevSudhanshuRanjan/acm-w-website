import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { preloadCriticalImages, preloadSecondaryImages } from './utils/imagePreloader'

// Preload critical images immediately
preloadCriticalImages();

// Preload secondary images after initial render
requestIdleCallback(() => {
  preloadSecondaryImages();
}, { timeout: 2000 });

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
