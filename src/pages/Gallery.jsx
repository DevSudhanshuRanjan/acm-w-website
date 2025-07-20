import React from "react";
import FluidGlass from "../components/FluidGlass";
import ScrollFloat from "../components/ScrollFloat";
import img from "../assets/img/gallery/gallery.js";
import BlurText from "../components/BlurText";
import Masonry from "../components/Masonry";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// image items for Masonry Effect in Prodigy
const prodigy = [
  {
    id: "1",
    img: img.prodigy1,
    height: 600,
  },
  {
    id: "2",
    img: img.prodigy2,
    height: 700,
  },
  {
    id: "3",
    img: img.prodigy3,
    height: 400,
  },
  {
    id: "4",
    img: img.prodigy4,
    height: 600,
  },
  {
    id: "5",
    img: img.prodigy5,
    height: 600,
  },
  {
    id: "6",
    img: img.prodigy6,
    height: 900,
  },
  {
    id: "7",
    img: img.prodigy7,
    height: 600,
  },
  {
    id: "8",
    img: img.prodigy8,
    height: 600,
  },
  {
    id: "9",
    img: img.prodigy9,
    height: 800,
  },
  {
    id: "10",
    img: img.prodigy10,
    height: 500,
  },
];

const Gallery = () => {
  useGSAP(() => {
    gsap.to(".Hour-of-Code-image-container .card-container", {
      transform: "translate(-150%)",
      scrollTrigger: {
        trigger: ".Hour-of-Code-image-container",
        scroller: "body",
        //   markers: true,
        start: "top 10%",
        end: "top -10%",
        scrub: 1,
        pin: true,
      },
    });
  });
  return (
    <div className="w-full">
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

      {/* prodigy section start */}
      <div className="prodigy-section-start w-full">
        <div className="prodigy-text-container h-[30vh] sm:h-[50vh] flex justify-center items-center">
          <BlurText
            text="Prodigy 24"
            delay={150}
            animateBy="words"
            direction="top"
            className="text-5xl sm:text-8xl mt-8 font-bold text-[#9a82f3]"
          />
        </div>
        <div className="prodigy-image-container w-full bg-[#9a82f3] p-4">
          <Masonry
            items={prodigy}
            ease="power3.out"
            duration={0.5}
            stagger={0.5}
            animateFrom="top"
            scaleOnHover={true}
            hoverScale={0.95}
          />
        </div>
      </div>
      {/* prodigy section end */}

      {/* Hour-of-Code section start */}
      <div className="Hour-of-Code-section-start w-full">
        <div className="Hour-of-Code-text-container h-[30vh] sm:h-[50vh] flex justify-center items-center">
          <BlurText
            text="Hour of Code"
            delay={150}
            animateBy="words"
            direction="top"
            className="text-5xl sm:text-8xl mt-8 font-bold text-[#9a82f3]"
          />
        </div>
        <div className="Hour-of-Code-image-container w-full bg-[#9a82f3] p-4">
          <div className="card-container flex overflow-x-hidden">
            <div className="card1 p-4 w-full sm:w-1/2  shrink-0">
              <img src={img.hour_of_code1} alt="" />
            </div>
            <div className="card2 p-4 w-full sm:w-1/2  shrink-0">
              <img src={img.hour_of_code2} alt="" />
            </div>
            <div className="card3 p-4 w-full sm:w-1/2  shrink-0">
              <img src={img.hour_of_code3} alt="" />
            </div>
            <div className="card4 p-4 w-full sm:w-1/2  shrink-0">
              <img src={img.hour_of_code4} alt="" />
            </div>
            <div className="card p-4 w-full sm:w-1/2  shrink-0">
              <img src={img.hour_of_code5} alt="" />
            </div>
            <div className="card5 p-4 w-full sm:w-1/2  shrink-0">
              <img src={img.hour_of_code6} alt="" />
            </div>
          </div>
        </div>
      </div>
      {/* prodigy section end */}
    </div>
  );
};

export default Gallery;
