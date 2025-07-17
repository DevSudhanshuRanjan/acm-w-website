import React from "react";
import FluidGlass from "../components/FluidGlass";
import ScrollFloat from "../components/ScrollFloat";
import img from "../assets/img/gallery/gallery";



const Gallery = () => {
  return (
    <div className="w-full">
      {/* gallery-text-gridmotion container start */}
      <div className="h-[30vh] sm:h-[50vh] relative overflow-hidden">
        <div className="h-[30vh] sm:h-[50vh] relative overflow-hidden">
          <img src={img.shrelocked1} className="w-full h-full object-cover" alt="" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-10 backdrop-blur-sm">
          <FluidGlass
            mode="lens" // or "bar", "cube"
            lensProps={{
              scale: 0.25,
              ior: 1.15,
              thickness: 5,
              chromaticAberration: 0.1,
              anisotropy: 0.01,
            }}
          />
        </div>
      </div>
      {/* gallery-text-gridmotion container end */}

      {/* Prodigy-24 start */}
      <div className="w-full">
        {/* prodigy-text-container */}
        <div className="prodigy-text-container h-[30vh] flex items-center justify-center text-6xl font-bold">
          Prodigy 24
        </div>
        {/* prodigy-photo-container */}
      </div>
      {/* Prodigy-24 end */}
    </div>
  );
};

export default Gallery;
