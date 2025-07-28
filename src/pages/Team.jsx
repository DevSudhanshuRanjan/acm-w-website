import React from "react";
import LetterGlitch from "../components/LetterGlitch";
import FuzzyText from "../components/FuzzyText";
import ChromaGrid from "../components/ChromaGrid";
import img from "../assets/img/acm_team/img";
import SplitText from "../components/SplitText";
import Particles from "../components/Particles";
import TeamBanner from "../assets/img/Team_Banner.webp";
import team_video from "../assets/video/team_output.mp4";

import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const boe = [
  {
    image: img.lavanya_arora,
    title: "Lavanya Arora",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#4F46E5",
    gradient: "linear-gradient(145deg,#4F46E5,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.kavya_chugh,
    title: "Kavya Chugh",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg,#10B981,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.rishitt_gupta,
    title: "Rishitt Gupta",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(165deg,#F59E0B,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.aarohi_sharma,
    title: "Aarohi Sharma",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#EF4444",
    gradient: "linear-gradient(195deg,#EF4444,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.gurmehr_gulati,
    title: "Gurmehr Singh Gulati",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(225deg, #8B5CF6, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.milan_singhal,
    title: "Milan Singhal",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.supragya_gandotra,
    title: "Supragya Gandotra",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#4F46E5",
    gradient: "linear-gradient(145deg,#4F46E5,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.dev_sharma,
    title: "Dev Sharma",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg,#10B981,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.md_arslan,
    title: "Md. Arslan",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(165deg,#F59E0B,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.smriti_walia,
    title: "Smriti Walia",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#EF4444",
    gradient: "linear-gradient(195deg,#EF4444,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.jahnavi_saxena,
    title: "Jahnavi Saxena",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(225deg, #8B5CF6, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.hiral_mittal,
    title: "Hiral Mittal",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.aanshi,
    title: "Anshi Agarwal",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg,#10B981,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.amrit_raj_garg,
    title: "Amrit Raj Garg",
    subtitle: "Member, BOE, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#4F46E5",
    gradient: "linear-gradient(145deg,#4F46E5,#000)",
    url: "https://github.com/sarahjohnson",
  },
];

const executives = [
  {
    image: img.sachi_choudhary,
    title: "Mrs. Sachi Choudhary",
    subtitle: "Faculty Coordinator",
    linkedin: "@sarahjohnson",
    borderColor: "#4F46E5",
    gradient: "linear-gradient(145deg,#4F46E5,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.devanshi_raghav,
    title: "Devanshi Raghav",
    subtitle: "Chairperson, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg,#10B981,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.hritvik_garg,
    title: "Hritvik Garg",
    subtitle: "Vice-Chairperson, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(165deg,#F59E0B,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.stuti_jain,
    title: "Stuti Jain",
    subtitle: "Treasurer, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#EF4444",
    gradient: "linear-gradient(195deg,#EF4444,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.kinjal_srivastava,
    title: "Kinjal Srivastava",
    subtitle: "Secretary, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(225deg, #8B5CF6, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.atharv_chandorikar,
    title: "Atharv Chandorikar",
    subtitle: "Joint-Secretary, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4, #000)",
    url: "https://github.com/sarahjohnson",
  },
];

const office_bearers = [
  {
    image: img.sudhanshu_ranjan,
    title: "Sudhanshu Ranjan",
    subtitle: "Technical Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#4F46E5",
    gradient: "linear-gradient(145deg,#4F46E5,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.navneet_kumar,
    title: "Navneet Kumar",
    subtitle: "Joint Technical Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg,#10B981,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.vridhi_jain,
    title: "Vridhi Jain",
    subtitle: "Event Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(165deg,#F59E0B,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.mrigank_singh,
    title: "Mrigank Singh",
    subtitle: "Joint Event Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#EF4444",
    gradient: "linear-gradient(195deg,#EF4444,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.krish_mishra,
    title: "Krish Mishra",
    subtitle: "PR & Sponsorship Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(225deg, #8B5CF6, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.aadrika_behl,
    title: "Aadrika Behl",
    subtitle: "Joint PR & Sponsorship Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.vrishali_sahay,
    title: "Vrishali Sahay",
    subtitle: "Editorial Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#4F46E5",
    gradient: "linear-gradient(145deg,#4F46E5,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.aanchal_agarwal,
    title: "Aanchal Agarwal",
    subtitle: "CSR Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg,#10B981,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.bhavya_talwar,
    title: "Bhavya Talwar",
    subtitle: "Operations Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(165deg,#F59E0B,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.aditya_dagar,
    title: "Aaditya Dagar",
    subtitle: "Design Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#EF4444",
    gradient: "linear-gradient(195deg,#EF4444,#000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.dhaniksha,
    title: "Dhaniksha",
    subtitle: "Joint Design Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(225deg, #8B5CF6, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.raghav_singhal,
    title: "Raghav Singhal",
    subtitle: "VFX Head, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: img.mouli_rathor,
    title: "Mouli Rathor",
    subtitle: "Mouli Rathor, ACM-W",
    github: "LavanyaArora08",
    linkedin: "@sarahjohnson",
    borderColor: "#10B981",
    gradient: "linear-gradient(210deg,#10B981,#000)",
    url: "https://github.com/sarahjohnson",
  },
];

const Team = () => {
  const videoRef = useRef();
  const heroSectionRef = useRef(); // Add a ref for your hero-section

  useGSAP(() => {
    const video = videoRef.current;
    if (!video) return;

    let scrollTriggerInstance; // Declare a variable to hold the ScrollTrigger instance

    const setupAnimation = () => {
      const videoDuration = video.duration;

      scrollTriggerInstance = ScrollTrigger.create({
        // Assign the instance
        trigger: heroSectionRef.current, // Use the ref for the trigger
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
      video.addEventListener("loadedmetadata", setupAnimation);
    }

    // Cleanup function for useGSAP
    return () => {
      video.removeEventListener("loadedmetadata", setupAnimation);
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill(); // IMPORTANT: Kill the ScrollTrigger instance
      }
    };
  }, []);

  return (
    <div ref={heroSectionRef} className="hero-section overflow-hidden">
      {/* Hero section start */}
      <div className="sm:hidden relative w-full h-auto md:h-[100vh] bg-gradient-to-r from-purple-400 to-pink-400">
        <img
          src={TeamBanner}
          alt="Team Banner"
          className="w-full h-auto md:h-full object-cover"
        />

        {/* Particles overlay */}
        <div className="absolute inset-0 z-10">
          <Particles
            particleCount={200}
            particleSpread={25}
            speed={0.08}
            particleColors={[
              "#8B5CF6",
              "#EC4899",
              "#06B6D4",
              "#F59E0B",
              "#10B981",
            ]}
            moveParticlesOnHover={true}
            particleHoverFactor={3}
            alphaParticles={true}
            particleBaseSize={800}
            sizeRandomness={0.5}
            cameraDistance={15}
            disableRotation={false}
          />
        </div>
      </div>
      <div className="hidden sm:block video relative w-full h-[75vh]">
        <video
          src={team_video}
          muted
          playsInline
          preload="auto"
          ref={videoRef}
          className="w-full h-full object-cover"
          style={{ display: "block" }}
        />
      </div>

      <div />
      {/* Hero section end */}

      {/* Team section start */}
      <div className="team-section-start-container w-full bg-[#271549] flex flex-col items-center">
        {/* boe section start */}
        <div className="boe-section-start">
          <div className="boe-text w-full flex items-center justify-center h-[20vh] bg-white ">
            <SplitText
              text="Board Of Executives"
              className="text-[#271549] text-4xl md:text-6xl font-semibold"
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
          <div className="boe-cards-container">
            <div className="h-full relative">
              <ChromaGrid
                items={boe}
                radius={250}
                damping={0.45}
                fadeOut={0.6}
                ease="power1.out"
              />
            </div>
          </div>
        </div>
        {/* boe section end */}

        {/* executives section start */}
        <div className="executives-section-start">
          <div className="executives-text w-full flex items-center justify-center h-[20vh] bg-white ">
            <SplitText
              text="Executives"
              className="text-[#271549] text-4xl md:text-6xl font-semibold"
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
          <div className="executives-cards-container">
            <div className="h-full relative">
              <ChromaGrid
                items={executives}
                radius={250}
                damping={0.45}
                fadeOut={0.6}
                ease="power1.out"
              />
            </div>
          </div>
        </div>
        {/* executives section end */}

        {/* office_bearers section start */}
        <div className="office_bearers-section-start">
          <div className="office_bearers-text w-full flex items-center justify-center h-[20vh] bg-white ">
            <SplitText
              text="office Bearers"
              className="text-[#271549] text-4xl md:text-6xl font-semibold"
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
          <div className="office_bearers-cards-container">
            <div className="h-full relative">
              <ChromaGrid
                items={office_bearers}
                radius={250}
                damping={0.45}
                fadeOut={0.6}
                ease="power1.out"
              />
            </div>
          </div>
        </div>
        {/* office_bearers section end */}
      </div>
    </div>
  );
};

export default Team;
