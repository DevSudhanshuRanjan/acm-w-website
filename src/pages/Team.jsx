import ChromaGrid from "../components/ChromaGrid";
import img from "../assets/img/acm_team/img";
import SplitText from "../components/SplitText";
import LightRays from '../components/LightRays';
import groupImage from "../assets/img/grp_photo.webp";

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

import React, { useRef } from "react";

const Team = () => {
  const heroSectionRef = useRef(null);

  return (
    <div ref={heroSectionRef} className="hero-section overflow-hidden">
      {/* Hero Section Start */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-8">
        {/* Background Layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0015] via-[#1a0033] via-[#0d1b2a] to-black z-[-3]" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-purple-900/30 z-[-2]" />

        {/* Particles */}
        <div className="absolute inset-0 opacity-30 z-[-1]">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-pink-300 rounded-full animate-bounce delay-1000" />
          <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-blue-300 rounded-full animate-pulse delay-2000" />
          <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-purple-300 rounded-full animate-bounce delay-500" />
        </div>

        {/* Light Rays */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <LightRays
            raysOrigin="top-center"
            raysColor="#ffffff"
            raysSpeed={1.5}
            lightSpread={0.9}
            rayLength={2.5}
            followMouse={true}
            mouseInfluence={0.3}
            noiseAmount={0.15}
            distortion={0.18}
            pulsating={true}
            className="opacity-60"
          />
        </div>

        {/* Blur Overlay */}
        <div className="absolute inset-0 backdrop-blur-sm z-0" />

        {/* Floating Gradient Blobs */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-2xl animate-pulse z-0" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-2xl animate-pulse delay-2000 z-0" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          {/* Heading */}
          <h1 className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight text-center">
            {/* Line 1: "Meet Our" */}
            <div className="block mb-4">
              <SplitText
                text="Meet Our"
                charClassName="inline-block"
                delay={100}
                duration={0.8}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 100, scale: 0.7 }}
                to={{ opacity: 1, y: 0, scale: 1 }}
              />
            </div>

            {/* Line 2: "Exceptional Team" */}
            <div className="block">
              <span className="mr-8">
                <SplitText
                  text="Exceptional"
                  charClassName="inline-block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400"
                  delay={300}
                  duration={0.8}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 100, scale: 0.7 }}
                  to={{ opacity: 1, y: 0, scale: 1 }}
                />
              </span>
              <SplitText
                text="Team"
                charClassName="inline-block bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-blue-300"
                delay={500}
                duration={0.8}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 100, scale: 0.7 }}
                to={{ opacity: 1, y: 0, scale: 1 }}
              />
            </div>
          </h1>

          {/* Subtitle */}
          <p className="mt-8 text-white/80 text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto">
            Discover the brilliant minds behind our success
          </p>

          {/* CTA Button */}
          <div className="mt-12">
            <button className="relative group px-8 py-4 rounded-full border border-white/20 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 text-white text-lg font-medium hover:scale-105 hover:shadow-xl transition-all duration-500">
              <span className="z-10 relative">Meet the Team</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-pink-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-white/70 text-sm tracking-wider uppercase mb-2">Scroll</span>
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center items-start relative overflow-hidden group">
              <div className="w-1.5 h-3 bg-white/70 rounded-full mt-2 animate-ping" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </div>
      {/* Hero Section End */}

      {/* Team section start */}
      <div className="bg-gradient-to-br from-[#0a0015] via-[#1a0033] via-[#0d1b2a] to-[#000000]">
        <div className="boe-section-start bg-gradient-to-br from-[#0a0015] via-[#1a0033] via-[#0d1b2a] to-[#000000]">
          <div className="boe-text w-full flex items-center justify-center h-[20vh]">
            <SplitText
              text="Board Of Executives"
              className="text-white text-4xl md:text-6xl font-semibold"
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

        {/* executives section start */}
        <div className="executives-section-start bg-gradient-to-br from-[#0a0015] via-[#1a0033] via-[#0d1b2a] to-[#000000]">
          <div className="executives-text w-full flex items-center justify-center h-[20vh]">
            <SplitText
              text="Executives"
              className="text-white text-4xl md:text-6xl font-semibold"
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
        <div className="office_bearers-section-start bg-gradient-to-br from-[#0a0015] via-[#1a0033] via-[#0d1b2a] to-[#000000]">
          <div className="office_bearers-text w-full flex items-center justify-center h-[20vh]">
            <SplitText
              text="Office Bearers"
              className="text-white text-4xl md:text-6xl font-semibold"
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
