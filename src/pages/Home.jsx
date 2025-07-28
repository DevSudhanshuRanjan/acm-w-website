import Hyperspeed from "../components/Hyperspeed";
import SplitText from "../components/SplitText";
import CurvedLoop from "../components/CurvedLoop";
import BlurText from "../components/BlurText";
import CountUp from "../components/CountUp";
import groupImage from "../assets/img/group_image.webp";
import groupImageGhibli from "../assets/img/group_image_ghibli.webp";
import { Link } from "react-router-dom";
import "./Home.css";
import outputVideo from "../assets/video/output.mp4";
import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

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

  const videoRef = useRef();
  const mainDivRef = useRef(); // Add a ref for your main-div

  useGSAP(() => {
    const video = videoRef.current;
    if (!video) return;

    let scrollTriggerInstance; // Declare a variable to hold the ScrollTrigger instance

    const setupAnimation = () => {
      const videoDuration = video.duration;

      scrollTriggerInstance = ScrollTrigger.create({ // Assign the instance
        trigger: mainDivRef.current, // Use the ref for the trigger
        start: "top top",
        end: `+=${window.innerHeight * 2}`,
        pin: true,
        scrub: 5,
        onUpdate: (self) => {
          const targetTime = self.progress * videoDuration;
          video.currentTime = targetTime;
        },
        onEnter: () => {
          video.pause();
        },
      });
    };

    if (video.readyState >= 1) {
      setupAnimation();
    } else {
      video.addEventListener('loadedmetadata', setupAnimation);
    }

    // Cleanup function for useGSAP
    return () => {
      video.removeEventListener('loadedmetadata', setupAnimation);
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill(); // IMPORTANT: Kill the ScrollTrigger instance
      }
    };
  }, []);
  
  
  return (
    <>
      {/* home page section start */}
      <div ref={mainDivRef} className="main-div w-full h-screen relative bg-black flex items-center justify-center text-white overflow-y-hidden">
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
            <BlurText
              text="UPES ACM - W"
              delay={150}
              animateBy="words"
              direction="top"
              className="text-5xl sm:text-8xl mt-8 font-bold text-[#9a82f3]"
            />
          </div>

          {/* Animated Buttons Container */}
          <div className="button-container mt-8 md:mt-12 flex flex-col sm:flex-row gap-4 z-20 px-4">
            <a
              href="https://konfhub.com/upes-acm-acm-w-member-registration"
              target="_blank"
              rel="noopener noreferrer"
              className="nbutton group relative overflow-hidden px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-xl text-white font-semibold transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center justify-center gap-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/40 group-hover:to-pink-600/40 transition-all duration-500"></div>
              <span className="relative z-10 text-sm md:text-base">
                Become a Member →
              </span>
              <i className="ti-angle-right relative z-10 transform transition-transform duration-300 group-hover:translate-x-1"></i>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </div>
            </a>

            <a
              href="https://www.upesacm.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="nbutton group relative overflow-hidden px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-md border border-blue-400/30 rounded-xl text-white font-semibold transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 flex items-center justify-center gap-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-600/0 group-hover:from-blue-600/40 group-hover:to-cyan-600/40 transition-all duration-500"></div>
              <span className="relative z-10 text-sm md:text-base">
                Visit UPES ACM →
              </span>
              <i className="ti-angle-right relative z-10 transform transition-transform duration-300 group-hover:translate-x-1"></i>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </div>
            </a>
          </div>
        </div>
        <div className="video z-10 w-1/2">
          <video
          src={outputVideo}
          muted
          playsInline
          preload="auto"
          ref={videoRef}
          />
        </div>
      </div>
      {/* home page section end */}

      {/* about section start */}
      <div className="about-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden ">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent mb-4">
              ABOUT
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          </div>

          {/* About content */}
          <div className="about-section-container mx-auto w-full max-w-6xl">
            <div className="container grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Photo container - left side */}
              <div className="photo-container order-2 md:order-1 flex justify-center">
                <div
                  className="w-full max-w-sm md:max-w-md h-auto rounded-3xl shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-purple-500/25 border-2 border-purple-400/30 aspect-[4/3] bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${groupImage})`,
                    transition: "background-image 0.5s ease-in-out",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundImage = `url(${groupImageGhibli})`)
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundImage = `url(${groupImage})`)
                  }
                ></div>
              </div>

              {/* Text container - right side */}
              <div className="text-container order-1 md:order-2">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl md:text-2xl font-semibold text-white">
                      WE ARE UPES ACM-W STUDENT CHAPTER
                    </h3>
                  </div>

                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    UPES ACM-W is an associated student chapter established 5
                    years after UPES ACM, with the prime objective of empowering
                    women in technology while promoting practical technological
                    knowledge in young university students.
                  </p>

                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    We work round-the-clock to hone the adroit programmer in our
                    girl members through many events, workshops, fests,
                    contests, and talks all year long. Our student body is
                    headed by confident and proficient members who work
                    seamlessly for this cause.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Link to About page */}
          <div className="flex justify-center mt-12">
            <Link
              to="/about"
              className="nbutton group relative overflow-hidden px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-xl text-white font-semibold transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center justify-center gap-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/40 group-hover:to-pink-600/40 transition-all duration-500"></div>
              <span className="relative z-10 text-sm md:text-base">
                Know More →
              </span>
              <i className="ti-angle-right relative z-10 transform transition-transform duration-300 group-hover:translate-x-1"></i>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </div>
            </Link>
          </div>

          {/* curved loop section */}
          <div className="curve-text-container w-full mt-16 md:mt-20">
            <CurvedLoop
              marqueeText="Largest ✦ Computer ✦ Society, ✦ at ✦ UPES ✦"
              speed={2}
              curveAmount={200}
              direction="right"
              interactive={true}
              className="custom-text-style text-white"
            />
          </div>
        </div>
      </div>
      {/* about section end */}

      {/* initiatives section start */}
      <div className="initiatives-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent mb-4">
              INITIATIVES
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          </div>

          {/* Initiatives Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* 21 Days of Code */}
            <div className="initiative-card group relative overflow-hidden bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-md border border-purple-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/20 group-hover:to-pink-600/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4 group-hover:rotate-180 transition-transform duration-500">
                    <span className="text-white font-bold text-xl">21</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                    21 Days Of Code
                  </h3>
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors duration-300">
                  We launched 21 Days of Code to promote the environment for
                  competitive programming and instil coding as second nature and
                  a daily habit for 21 regular days. Every year, we witness
                  active programmers come along with the spirit to learn, code
                  and practice.
                </p>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>

            {/* Code Anytime */}
            <div className="initiative-card group relative overflow-hidden bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-md border border-blue-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:-rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-cyan-600/0 group-hover:from-blue-600/20 group-hover:to-cyan-600/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-4 group-hover:rotate-180 transition-transform duration-500">
                    <span className="text-white font-bold text-lg">∞</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    CODE ANYTIME
                  </h3>
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors duration-300">
                  Code Anytime is our round-the-year initiative to encourage
                  free-spirited coding among beginners to amplify their passion
                  for programming.
                </p>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>

            {/* SPY-C */}
            <div className="initiative-card group relative overflow-hidden bg-gradient-to-br from-green-900/20 to-teal-900/20 backdrop-blur-md border border-green-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-green-600/0 to-teal-600/0 group-hover:from-green-600/20 group-hover:to-teal-600/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center mr-4 group-hover:rotate-180 transition-transform duration-500">
                    <span className="text-white font-bold text-lg">C</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-green-300 transition-colors duration-300">
                    SPY-C
                  </h3>
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors duration-300">
                  SPY-C is an initiative to build the core foundation of
                  programming and aid students in overcoming their dread of
                  programming by perfecting their knowledge of the C language
                  through the help of their seniors.
                </p>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>

            {/* Hour of Code */}
            <div className="initiative-card group relative overflow-hidden bg-gradient-to-br from-orange-900/20 to-red-900/20 backdrop-blur-md border border-orange-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:-rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/0 to-red-600/0 group-hover:from-orange-600/20 group-hover:to-red-600/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mr-4 group-hover:rotate-180 transition-transform duration-500">
                    <span className="text-white font-bold text-lg">1h</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-orange-300 transition-colors duration-300">
                    Hour Of Code
                  </h3>
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors duration-300">
                  The CSR team puts their words to action, and brings smiles
                  across the faces of the underprivileged society. The team
                  parts education in the most exciting manner and makes the
                  activities as interactive and intriguing as possible.
                </p>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* initiatives section end */}

      {/* achievements section start */}
      <div className="achievements-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent mb-4">
              ACHIEVEMENTS
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          </div>

          {/* Awards Grid */}
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-16">
            {/* Outstanding Chapter Award - 2023 */}
            <div className="achievement-card group relative overflow-hidden bg-gradient-to-br from-yellow-900/20 to-orange-900/20 backdrop-blur-md border border-yellow-500/30 rounded-3xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/0 to-orange-600/0 group-hover:from-yellow-600/20 group-hover:to-orange-600/20 transition-all duration-500 rounded-3xl"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

              <div className="relative z-10">
                <div className="flex items-start mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mr-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <span className="text-white text-2xl">🏆</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-yellow-300 transition-colors duration-300 leading-tight">
                      Outstanding Chapter Award - 2023
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base mt-2 group-hover:text-gray-300 transition-colors duration-300">
                      Awarded by ACM India
                    </p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-75">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>

            {/* Best Student Chapter Award - 2021 */}
            <div className="achievement-card group relative overflow-hidden bg-gradient-to-br from-emerald-900/20 to-teal-900/20 backdrop-blur-md border border-emerald-500/30 rounded-3xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:-rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/0 to-teal-600/0 group-hover:from-emerald-600/20 group-hover:to-teal-600/20 transition-all duration-500 rounded-3xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

              <div className="relative z-10">
                <div className="flex items-start mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mr-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <span className="text-white text-2xl">🌟</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors duration-300 leading-tight">
                      Best Student Chapter Award for Outstanding Community
                      Service - 2021
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base mt-2 group-hover:text-gray-300 transition-colors duration-300">
                      Awarded by ACM India
                    </p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-75">
                  <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>

            {/* Excellence Award - 2020 */}
            <div className="achievement-card group relative overflow-hidden bg-gradient-to-br from-violet-900/20 to-indigo-900/20 backdrop-blur-md border border-violet-500/30 rounded-3xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 to-indigo-600/0 group-hover:from-violet-600/20 group-hover:to-indigo-600/20 transition-all duration-500 rounded-3xl"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-indigo-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

              <div className="relative z-10">
                <div className="flex items-start mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl flex items-center justify-center mr-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <span className="text-white text-2xl">🎯</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-violet-300 transition-colors duration-300 leading-tight">
                      Student Chapter Excellence Award Winners for Outstanding
                      Chapter Activities - 2020
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base mt-2 group-hover:text-gray-300 transition-colors duration-300">
                      Awarded by ACM International
                    </p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-75">
                  <div className="w-8 h-8 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>

            {/* Runner Up Award - 2016 */}
            <div className="achievement-card group relative overflow-hidden bg-gradient-to-br from-slate-900/20 to-gray-900/20 backdrop-blur-md border border-slate-500/30 rounded-3xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:-rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-600/0 to-gray-600/0 group-hover:from-slate-600/20 group-hover:to-gray-600/20 transition-all duration-500 rounded-3xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-slate-500/20 to-gray-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

              <div className="relative z-10">
                <div className="flex items-start mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-slate-500 to-gray-500 rounded-2xl flex items-center justify-center mr-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <span className="text-white text-2xl">🥈</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-slate-300 transition-colors duration-300 leading-tight">
                      Best Student Chapter Award (Runner Up) - 2016
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base mt-2 group-hover:text-gray-300 transition-colors duration-300">
                      Awarded by ACM India
                    </p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-75">
                  <div className="w-8 h-8 bg-gradient-to-r from-slate-500 to-gray-500 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* Year Established */}
            <div className="stat-card group relative overflow-hidden bg-gradient-to-br from-cyan-900/20 to-blue-900/20 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-110 hover:rotate-3">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 group-hover:bg-gradient-to-br group-hover:from-cyan-500/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -top-2 -right-2 opacity-20 group-hover:opacity-40 transition-opacity duration-500 transform group-hover:scale-125">
                <span className="text-4xl">📅</span>
              </div>

              <div className="relative z-10 text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  2014
                </div>
                <p className="text-gray-400 text-xs md:text-sm font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                  YEAR OF ESTB.
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-500/30 rounded-2xl group-hover:animate-pulse transition-all duration-500"></div>
            </div>

            {/* Awards Won */}
            <div className="stat-card group relative overflow-hidden bg-gradient-to-br from-pink-900/20 to-rose-900/20 backdrop-blur-md border border-pink-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-110 hover:rotate-3">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 group-hover:bg-gradient-to-br group-hover:from-pink-500/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -top-2 -right-2 opacity-20 group-hover:opacity-40 transition-opacity duration-500 transform group-hover:scale-125">
                <span className="text-4xl">🏅</span>
              </div>

              <div className="relative z-10 text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CountUp
                    from={0}
                    to={3}
                    separator=","
                    direction="up"
                    duration={1}
                    className="count-up-text"
                  /> 
                </div>
                <p className="text-gray-400 text-xs md:text-sm font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                  AWARDS WON
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-pink-500/30 rounded-2xl group-hover:animate-pulse transition-all duration-500"></div>
            </div>

            {/* Happy Members */}
            <div className="stat-card group relative overflow-hidden bg-gradient-to-br from-green-900/20 to-emerald-900/20 backdrop-blur-md border border-green-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-110 hover:rotate-3">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 group-hover:bg-gradient-to-br group-hover:from-green-500/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -top-2 -right-2 opacity-20 group-hover:opacity-40 transition-opacity duration-500 transform group-hover:scale-125">
                <span className="text-4xl">👥</span>
              </div>

              <div className="relative z-10 text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CountUp
                    from={0}
                    to={600}
                    separator=","
                    direction="up"
                    duration={1}
                    className="count-up-text"
                  /> +
                </div>
                <p className="text-gray-400 text-xs md:text-sm font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                  HAPPY MEMBERS
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-green-500/30 rounded-2xl group-hover:animate-pulse transition-all duration-500"></div>
            </div>

            {/* Cups of Coffee */}
            <div className="stat-card group relative overflow-hidden bg-gradient-to-br from-amber-900/20 to-yellow-900/20 backdrop-blur-md border border-amber-500/30 rounded-2xl p-6 md:p-8 transform transition-all duration-700 hover:scale-110 hover:rotate-3">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 group-hover:bg-gradient-to-br group-hover:from-amber-500/20 transition-all duration-500 rounded-2xl"></div>
              <div className="absolute -top-2 -right-2 opacity-20 group-hover:opacity-40 transition-opacity duration-500 transform group-hover:scale-125">
                <span className="text-4xl">☕</span>
              </div>

              <div className="relative z-10 text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CountUp
                    from={0}
                    to={1000}
                    separator=","
                    direction="up"
                    duration={1}
                    className="count-up-text"
                  />
                  +
                </div>
                <p className="text-gray-400 text-xs md:text-sm font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                  CUPS OF COFFEE
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-amber-500/30 rounded-2xl group-hover:animate-pulse transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </div>
      {/* achievements section end */}
    </>
  );
};

export default Home;
