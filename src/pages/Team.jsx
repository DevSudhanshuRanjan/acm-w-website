import React from "react";
import LetterGlitch from "../components/LetterGlitch";
import FuzzyText from "../components/FuzzyText";
import ChromaGrid from "../components/ChromaGrid";
import img from "../assets/img/acm_team/img";

// gradient options for ChromaGrid

// borderColor: "#4F46E5",
//       gradient: "linear-gradient(145deg,#4F46E5,#000)",

// borderColor: "#10B981",
//       gradient: "linear-gradient(210deg,#10B981,#000)",

// borderColor: "#F59E0B",
//       gradient: "linear-gradient(165deg,#F59E0B,#000)",

// borderColor: "#EF4444",
//       gradient: "linear-gradient(195deg,#EF4444,#000)",

// borderColor: "#8B5CF6",
//       gradient: "linear-gradient(225deg, #8B5CF6, #000)",

// borderColor: "#06B6D4",
//       gradient: "linear-gradient(135deg, #06B6D4, #000)",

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

const Team = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero section start */}
      <div className="w-full h-[50vh] relative">
        {/* Background layer - LetterGlitch */}
        <div className="absolute inset-0 z-0">
          <LetterGlitch
            glitchSpeed={50}
            centerVignette={true}
            outerVignette={false}
            smooth={true}
          />
        </div>

        {/* Foreground layer - FuzzyText */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <FuzzyText
            baseIntensity={0}
            hoverIntensity={0.1}
            enableHover={true}
            fontSize="clamp(4rem, 8vw, 6rem)"
            color="#fff"
          >
            Team
          </FuzzyText>
        </div>
      </div>
      {/* Hero section start */}

      {/* Team section start */}
      <div className="team-section-start-container w-full bg-[#271549] pt-10">
        <div className="h-full relative m-5 p-10 gap-5">
          <ChromaGrid
            items={boe}
            radius={300}
            damping={0.45}
            fadeOut={0.6}
            ease="power3.out"
          />
        </div>
      </div>
    </div>
  );
};

export default Team;
