import React, { Suspense, lazy, useState, useEffect, useMemo } from "react";
import "./Gallery.css";
import img from "../assets/img/gallery/gallery.js";

// Lazy load components for better performance
const GalleryHero = lazy(() => import("../components/gallery/GalleryHero"));
const GalleryMasonry = lazy(() => import("../components/gallery/GalleryMasonry"));
const GalleryLoadingSkeleton = lazy(() => import("../components/gallery/GalleryLoadingSkeleton"));

// Enhanced gallery data with categories and metadata
const galleryData = {
  featured: [
    { id: "featured-1", img: img.prodigy1, alt: "Prodigy 24 - Opening Ceremony", event: "Prodigy 24", category: "Events", tags: ["featured", "prodigy", "ceremony"] },
    { id: "featured-2", img: img.hour_of_code1, alt: "Hour of Code - Learning Session", event: "Hour of Code", category: "Workshops", tags: ["featured", "education", "coding"] },
    { id: "featured-3", img: img.shrelocked1, alt: "Shrelocked - Mystery Challenge", event: "Shrelocked", category: "Competitions", tags: ["featured", "challenge", "mystery"] },
    { id: "featured-4", img: img.prodigy5, alt: "Prodigy 24 - Networking Session", event: "Prodigy 24", category: "Events", tags: ["featured", "networking", "collaboration"] },
  ],
  events: [
    { id: "prodigy-1", img: img.prodigy1, alt: "Prodigy 24 - Opening Ceremony", event: "Prodigy 24", category: "Events", tags: ["prodigy", "ceremony", "innovation"] },
    { id: "prodigy-2", img: img.prodigy2, alt: "Prodigy 24 - Technical Competitions", event: "Prodigy 24", category: "Events", tags: ["prodigy", "competition", "technical"] },
    { id: "prodigy-3", img: img.prodigy3, alt: "Prodigy 24 - Team Collaborations", event: "Prodigy 24", category: "Events", tags: ["prodigy", "teamwork", "collaboration"] },
    { id: "prodigy-4", img: img.prodigy4, alt: "Prodigy 24 - Innovation Showcase", event: "Prodigy 24", category: "Events", tags: ["prodigy", "innovation", "showcase"] },
    { id: "prodigy-5", img: img.prodigy5, alt: "Prodigy 24 - Networking Session", event: "Prodigy 24", category: "Events", tags: ["prodigy", "networking", "community"] },
    { id: "prodigy-6", img: img.prodigy6, alt: "Prodigy 24 - Awards Ceremony", event: "Prodigy 24", category: "Events", tags: ["prodigy", "awards", "achievement"] },
    { id: "prodigy-7", img: img.prodigy7, alt: "Prodigy 24 - Workshop Sessions", event: "Prodigy 24", category: "Events", tags: ["prodigy", "workshop", "learning"] },
    { id: "prodigy-8", img: img.prodigy8, alt: "Prodigy 24 - Tech Talks", event: "Prodigy 24", category: "Events", tags: ["prodigy", "talks", "technology"] },
    { id: "prodigy-9", img: img.prodigy9, alt: "Prodigy 24 - Group Activities", event: "Prodigy 24", category: "Events", tags: ["prodigy", "activities", "group"] },
    { id: "prodigy-10", img: img.prodigy10, alt: "Prodigy 24 - Closing Moments", event: "Prodigy 24", category: "Events", tags: ["prodigy", "closing", "celebration"] },
    { id: "ttr-1", img: img.tech_titan_relay1, alt: "Tech Titan Relay - Competition Day", event: "Tech Titan Relay", category: "Events", tags: ["relay", "competition", "challenge"] },
    { id: "ttr-2", img: img.tech_titan_relay2, alt: "Tech Titan Relay - Team Challenges", event: "Tech Titan Relay", category: "Events", tags: ["relay", "teamwork", "technical"] },
    { id: "ttr-3", img: img.tech_titan_relay3, alt: "Tech Titan Relay - Final Showdown", event: "Tech Titan Relay", category: "Events", tags: ["relay", "finale", "victory"] },
  ],
  workshops: [
    { id: "hoc-1", img: img.hour_of_code1, alt: "Hour of Code - Learning Session", event: "Hour of Code", category: "Workshops", tags: ["coding", "education", "learning"] },
    { id: "hoc-2", img: img.hour_of_code2, alt: "Hour of Code - Coding Workshop", event: "Hour of Code", category: "Workshops", tags: ["coding", "workshop", "hands-on"] },
    { id: "hoc-3", img: img.hour_of_code3, alt: "Hour of Code - Student Engagement", event: "Hour of Code", category: "Workshops", tags: ["coding", "students", "engagement"] },
    { id: "hoc-4", img: img.hour_of_code4, alt: "Hour of Code - Mentorship Program", event: "Hour of Code", category: "Workshops", tags: ["coding", "mentorship", "guidance"] },
    { id: "hoc-5", img: img.hour_of_code5, alt: "Hour of Code - Collaborative Coding", event: "Hour of Code", category: "Workshops", tags: ["coding", "collaboration", "teamwork"] },
    { id: "hoc-6", img: img.hour_of_code6, alt: "Hour of Code - Achievement Celebration", event: "Hour of Code", category: "Workshops", tags: ["coding", "achievement", "success"] },
    { id: "cat-1", img: img.code_any_time1, alt: "Code Any Time - 24/7 Learning", event: "Code Any Time", category: "Workshops", tags: ["coding", "flexible", "continuous"] },
    { id: "cat-2", img: img.code_any_time2, alt: "Code Any Time - Flexible Sessions", event: "Code Any Time", category: "Workshops", tags: ["coding", "flexible", "sessions"] },
    { id: "cat-3", img: img.code_any_time3, alt: "Code Any Time - Community Support", event: "Code Any Time", category: "Workshops", tags: ["coding", "community", "support"] },
  ],
  competitions: [
    { id: "shr-1", img: img.shrelocked1, alt: "Shrelocked - Mystery Challenge", event: "Shrelocked", category: "Competitions", tags: ["mystery", "challenge", "problem-solving"] },
    { id: "shr-2", img: img.shrelocked2, alt: "Shrelocked - Problem Solving", event: "Shrelocked", category: "Competitions", tags: ["mystery", "problems", "analytical"] },
    { id: "shr-3", img: img.shrelocked3, alt: "Shrelocked - Team Strategy", event: "Shrelocked", category: "Competitions", tags: ["mystery", "strategy", "teamwork"] },
    { id: "shr-4", img: img.shrelocked4, alt: "Shrelocked - Investigation Mode", event: "Shrelocked", category: "Competitions", tags: ["mystery", "investigation", "detective"] },
    { id: "shr-5", img: img.shrelocked5, alt: "Shrelocked - Clue Discovery", event: "Shrelocked", category: "Competitions", tags: ["mystery", "clues", "discovery"] },
    { id: "shr-6", img: img.shrelocked6, alt: "Shrelocked - Victory Moments", event: "Shrelocked", category: "Competitions", tags: ["mystery", "victory", "achievement"] },
  ]
};

// Performance-optimized loading fallback component
const GalleryFallback = React.memo(() => (
  <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000]">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-white/60 text-lg font-medium" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
        Loading Gallery...
      </p>
    </div>
  </div>
));

GalleryFallback.displayName = 'GalleryFallback';

// Performance-optimized Gallery component
const Gallery = React.memo(() => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Use RAF for smooth loading animation
    requestAnimationFrame(() => {
      setIsLoaded(true);
    });
  }, []);

  // Memoize the combined gallery images to prevent unnecessary recalculations
  const allImages = useMemo(() => [
    ...galleryData.featured,
    ...galleryData.events,
    ...galleryData.workshops,
    ...galleryData.competitions
  ], []);

  return (
    <div 
      className={`gallery-container w-full min-h-screen bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] text-white transition-opacity duration-1000 will-change-opacity ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      style={{ 
        fontFamily: 'Figtree, system-ui, -apple-system, sans-serif',
        transform: 'translateZ(0)', // GPU acceleration
        contentVisibility: 'auto'
      }}
    >
      {/* Performance-optimized Gallery Hero Section */}
      <Suspense fallback={<GalleryFallback />}>
        <GalleryHero />
      </Suspense>

      {/* Performance-optimized Single Continuous Gallery */}
      <div id="gallery-content" className="relative">
        <Suspense fallback={<GalleryLoadingSkeleton />}>
          <GalleryMasonry 
            images={allImages}
            title="Our Gallery"
            category="all"
          />
        </Suspense>
      </div>
    </div>
  );
});

Gallery.displayName = 'Gallery';

export default Gallery;