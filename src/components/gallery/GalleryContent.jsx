import React, { Suspense } from 'react';
import GalleryLoadingSkeleton from './GalleryLoadingSkeleton';
import GalleryMasonry from './GalleryMasonry';

// Gallery content wrapper component
const GalleryContent = React.memo(({ images, title = "Our Gallery", category = "all" }) => {
  return (
    <div id="gallery-content" className="relative">
      <Suspense fallback={<GalleryLoadingSkeleton />}>
        <GalleryMasonry 
          images={images}
          title={title}
          category={category}
        />
      </Suspense>
    </div>
  );
});

GalleryContent.displayName = 'GalleryContent';

export default GalleryContent;
