import React, { Suspense, lazy } from "react";
import "./Gallery.css";

// Lazy load components for better performance
const GalleryHero = lazy(() => import("../components/gallery/GalleryHero"));
const GalleryContainer = lazy(() => import("../components/gallery/GalleryContainer"));
const GalleryContent = lazy(() => import("../components/gallery/GalleryContent"));
const GalleryFallback = lazy(() => import("../components/gallery/GalleryFallback"));

// Import gallery data hook
import { useGalleryData } from "../components/gallery/GalleryDataProvider";

// Performance-optimized Gallery component
const Gallery = React.memo(() => {
  // Use the gallery data hook
  const { allImages } = useGalleryData();

  return (
    <Suspense fallback={<GalleryFallback />}>
      <GalleryContainer>
        {/* Performance-optimized Gallery Hero Section */}
        <Suspense fallback={<GalleryFallback />}>
          <GalleryHero />
        </Suspense>

        {/* Performance-optimized Single Continuous Gallery */}
        <Suspense fallback={<GalleryFallback />}>
          <GalleryContent 
            images={allImages}
            title="Our Gallery"
            category="all"
          />
        </Suspense>
      </GalleryContainer>
    </Suspense>
  );
});

Gallery.displayName = 'Gallery';

export default Gallery;