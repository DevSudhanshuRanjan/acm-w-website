import React from "react";
import Hyperspeed from "../components/Hyperspeed";
import { div } from "framer-motion/client";
import SplitText from "../components/SplitText";
import TextPressure from "../components/TextPressure";
import { contain } from "three/src/extras/TextureUtils.js";
import CurvedLoop from "../components/CurvedLoop";
import Particles from "../components/Particles";
import grpPhoto from "../assets/img/grp_photo.webp";
import FuzzyText from "../components/FuzzyText";

<Hyperspeed
  effectOptions={{
    onSpeedUp: () => {},
    onSlowDown: () => {},
    distortion: "turbulentDistortion",
    length: 100,
    roadWidth: 10,
    islandWidth: 2,
    lanesPerRoad: 4,
    fov: 90,
    fovSpeedUp: 150,
    speedUp: 2,
    carLightsFade: 0.4,
    totalSideLightSticks: 20,
    lightPairsPerRoadWay: 40,
    shoulderLinesWidthPercentage: 0.05,
    brokenLinesWidthPercentage: 0.1,
    brokenLinesLengthPercentage: 0.5,
    lightStickWidth: [0.12, 0.5],
    lightStickHeight: [1.3, 1.7],
    movingAwaySpeed: [60, 80],
    movingCloserSpeed: [-120, -160],
    carLightsLength: [400 * 0.03, 400 * 0.2],
    carLightsRadius: [0.05, 0.14],
    carWidthPercentage: [0.3, 0.5],
    carShiftX: [-0.8, 0.8],
    carFloorSeparation: [0, 5],
    colors: {
      roadColor: 0x080808,
      islandColor: 0x0a0a0a,
      background: 0x000000,
      shoulderLines: 0xffffff,
      brokenLines: 0xffffff,
      leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
      rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
      sticks: 0x03b3c3,
    },
  }}
/>;


const Home = () => {
  return (
    <>
      {/* home page section start */}
      <div className="main-div w-full h-screen relative  bg-black flex items-center justify-center text-white">
        <Hyperspeed />
        <div className="home-intro z-10 flex flex-col justify-center items-center">
          <div className="welcome-text">
            <SplitText
              text="Welcome to"
              className="text-6xl font-semibold text-center"
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />
          </div>
          <div className="upes-acm-text flex justify-center items-center gap-3 cursor-pointer">
            <div>
              <TextPressure
                text="UPES ACM-W"
                flex={true}
                alpha={false}
                stroke={false}
                width={true}
                weight={true}
                italic={false}
                textColor="#CF9FFF"
                strokeColor="#FFFFFF"
                minFontSize={90}
              />
            </div>
          </div>
        </div>
      </div>
      {/* home page section end */}

      {/* about section start */}
      <div className="about-section w-full h-screen relative text-white bg-linear-to-r from-[#0e0b16] to-[#0e0b16] ">
        {/* Particles container start */}
        <div
          style={{ width: "100%", height: "100vh", position: "absolute" }}
          className="cursor-pointer z-0"
        >
          <Particles
            particleColors={["#cba6ff", "#b84fff", "#ff66cc"]}
            particleCount={500}
            particleSpread={8}
            speed={0.4}
            particleBaseSize={200}
            moveParticlesOnHover={true}
            alphaParticles={true}
            disableRotation={true}
          />
        </div>
        {/* Particles container end */}

        {/* about/curved container start */}
        <div className="about-curved-container z-10 w-full h-full flex flex-col">
          {/* curved loop section start */}
          <div className="curve-text-container w-full h-1/4">
            <CurvedLoop
              marqueeText="Largest ✦ Computer ✦ Society, ✦ at ✦ UPES ✦"
              speed={2}
              curveAmount={200}
              direction="right"
              interactive={true}
              className="custom-text-style"
            />
          </div>
          {/* curved loop section end */}

          {/* about section containerstart */}
          <div className="about-section-container mx-auto w-3/4 mt-10">
            <div className="container grid md:grid-cols-2 rounded-[2rem] p-5 gap-2">
              <div className="img-container bg-white-900 rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-100 p-5">
                <img
                  src={grpPhoto}
                  alt="grp_photo_acm_w"
                  className="rounded-[2rem] w-full h-full object-cover"
                />
              </div>

              <div className="text-container bg-white-900 rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-100 p-5">
                <div className="m-2">
                  <h1 className="text-2xl font-semibold">
                    About UPES ACM-W
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* about/curved container end */}
      </div>
      {/* about section end */}
    </>
  );
};

export default Home;
