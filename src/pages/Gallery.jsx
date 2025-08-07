import React from "react";
import FluidGlass from "../components/FluidGlass";
import img from "../assets/img/gallery/gallery.js";
import BlurText from "../components/BlurText";
import { X } from 'lucide-react';
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogImage,
  MorphingDialogClose,
} from "../components/morphing-dialog";

// image items for Prodigy
const prodigy = [
  { id: "1", img: img.prodigy1, alt: "Prodigy Event 1" },
  { id: "2", img: img.prodigy2, alt: "Prodigy Event 2" },
  { id: "3", img: img.prodigy3, alt: "Prodigy Event 3" },
  { id: "4", img: img.prodigy4, alt: "Prodigy Event 4" },
  { id: "5", img: img.prodigy5, alt: "Prodigy Event 5" },
  { id: "6", img: img.prodigy6, alt: "Prodigy Event 6" },
  { id: "7", img: img.prodigy7, alt: "Prodigy Event 7" },
  { id: "8", img: img.prodigy8, alt: "Prodigy Event 8" },
  { id: "9", img: img.prodigy9, alt: "Prodigy Event 9" },
  { id: "10", img: img.prodigy10, alt: "Prodigy Event 10" },
];

// image items for Hour of Code
const hourOfCode = [
  { id: "1", img: img.hour_of_code1, alt: "Hour of Code Event 1" },
  { id: "2", img: img.hour_of_code2, alt: "Hour of Code Event 2" },
  { id: "3", img: img.hour_of_code3, alt: "Hour of Code Event 3" },
  { id: "4", img: img.hour_of_code4, alt: "Hour of Code Event 4" },
  { id: "5", img: img.hour_of_code5, alt: "Hour of Code Event 5" },
  { id: "6", img: img.hour_of_code6, alt: "Hour of Code Event 6" },
];

const Gallery = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] text-white" style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}>
      {/* gallery-text-gridmotion container start */}
      <div className="h-[30vh] sm:h-[50vh] relative overflow-hidden">
        <div className="h-[30vh] sm:h-[50vh] relative overflow-hidden">
          <img
            src={img.shrelocked1}
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-10 backdrop-blur-sm">
          <FluidGlass
            mode="lens"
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

      {/* Prodigy section start */}
      <div className="prodigy-section-start w-full">
        <div className="prodigy-text-container h-[30vh] sm:h-[50vh] flex justify-center items-center bg-gradient-to-br from-[#1a0033]/80 via-[#0d1b2a]/80 to-[#000000]/80">
          <BlurText
            text="Prodigy 24"
            delay={150}
            animateBy="words"
            direction="top"
            className="text-5xl sm:text-8xl mt-8 font-bold text-[#9a82f3]"
            style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}
          />
        </div>
        
        {/* Prodigy Images with Morphing Dialog */}
        <div className="prodigy-image-container w-full bg-gradient-to-br from-purple-600/30 via-[#9a82f3]/40 to-pink-600/30 p-4 sm:p-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6">
            {prodigy.map((item, index) => (
              <MorphingDialog key={item.id}>
                <MorphingDialogTrigger className="group relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 hover:scale-105 hover:shadow-2xl">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl">
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </MorphingDialogTrigger>

                <MorphingDialogContainer>
                  <MorphingDialogContent className="bg-transparent">
                    <div className="relative">
                      <MorphingDialogImage
                        src={item.img}
                        alt={item.alt}
                        className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
                      />
                      <MorphingDialogClose className="absolute -top-4 -right-4 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-800 hover:text-gray-900 shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-150">
                        <X size={20} />
                      </MorphingDialogClose>
                    </div>
                  </MorphingDialogContent>
                </MorphingDialogContainer>
              </MorphingDialog>
            ))}
          </div>
        </div>
      </div>
      {/* Prodigy section end */}

      {/* Hour of Code section start */}
      <div className="Hour-of-Code-section-start w-full">
        <div className="Hour-of-Code-text-container h-[30vh] sm:h-[50vh] flex justify-center items-center bg-gradient-to-br from-[#1a0033]/80 via-[#0d1b2a]/80 to-[#000000]/80">
          <BlurText
            text="Hour of Code"
            delay={150}
            animateBy="words"
            direction="top"
            className="text-5xl sm:text-8xl mt-8 font-bold text-[#9a82f3]"
            style={{ fontFamily: 'Figtree, system-ui, -apple-system, sans-serif' }}
          />
        </div>
        
        {/* Hour of Code Images with Morphing Dialog */}
        <div className="Hour-of-Code-image-container w-full bg-gradient-to-br from-purple-600/30 via-[#9a82f3]/40 to-pink-600/30 p-4 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {hourOfCode.map((item, index) => (
              <MorphingDialog key={item.id}>
                <MorphingDialogTrigger className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-white font-medium text-sm sm:text-base opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                      {item.alt}
                    </div>
                  </div>
                </MorphingDialogTrigger>

                <MorphingDialogContainer>
                  <MorphingDialogContent className="bg-transparent">
                    <div className="relative">
                      <MorphingDialogImage
                        src={item.img}
                        alt={item.alt}
                        className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
                      />
                      <MorphingDialogClose className="absolute -top-4 -right-4 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-800 hover:text-gray-900 shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-150">
                        <X size={20} />
                      </MorphingDialogClose>
                    </div>
                  </MorphingDialogContent>
                </MorphingDialogContainer>
              </MorphingDialog>
            ))}
          </div>
        </div>
      </div>
      {/* Hour of Code section end */}
    </div>
  );
};

export default Gallery;