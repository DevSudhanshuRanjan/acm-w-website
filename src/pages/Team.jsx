import React from "react";
import LetterGlitch from "../components/LetterGlitch";
import FuzzyText from "../components/FuzzyText";
import ChromaGrid from "../components/ChromaGrid";
import img from "../assets/img/acm_team/img";

const boe = [
  {
    image: img.lavanya_arora,
    title: "Lavanya Arora",
    subtitle: "Member, BOE, ACM-W",
    handle: "@sarahjohnson",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/sarahjohnson",
  },
  {
    image: "https://i.pravatar.cc/300?img=2",
    title: "Mike Chen",
    subtitle: "Backend Engineer",
    handle: "@mikechen",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://linkedin.com/in/mikechen",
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
      <div className="team-section-start-container w-full">
        <div style={{ height: "600px", position: "relative" }}>
          <ChromaGrid
            items={boe}
            radius={200}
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
