import { Link } from "react-router-dom";
import groupImage from "../../assets/img/group_image.webp";
import groupImageGhibli from "../../assets/img/group_image_ghibli.webp";
import SectionHeader from "./SectionHeader";

const AboutSection = () => {
  return (
    <div className="about-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden content-visibility-auto contain-paint">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1] translate-z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 transform-gpu">
        <SectionHeader title="ABOUT" />

        {/* About content */}
        <div className="about-section-container mx-auto w-full max-w-6xl">
          <div className="container grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Photo container - left side */}
            <div className="photo-container order-2 md:order-1 flex justify-center">
              <div className="group w-full max-w-sm md:max-w-md h-auto rounded-3xl shadow-2xl transform-gpu transition-transform duration-300 hover:scale-105 hover:shadow-purple-500/25 border-2 border-purple-400/30 aspect-[4/3] overflow-hidden relative will-change-transform contain-paint">
                <img 
                  src={groupImage} 
                  alt="ACM-W Group"
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 will-change-opacity transform-gpu"
                  loading="eager"
                  decoding="async"
                  width="640"
                  height="480"
                  fetchpriority="high"
                />
                {typeof window !== 'undefined' && window.innerWidth > 768 && (
                  <img 
                    src={groupImageGhibli}
                    alt="ACM-W Group Ghibli Style"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 will-change-opacity opacity-0 group-hover:opacity-100 transform-gpu"
                    loading="lazy"
                    decoding="async"
                    width="640"
                    height="480"
                  />
                )}
              </div>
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
            className="nbutton group relative overflow-hidden px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md border border-purple-400/30 rounded-xl text-white font-semibold transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center justify-center gap-2 transform-gpu will-change-transform"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/40 group-hover:to-pink-600/40 transition-colors duration-300"></div>
            <span className="relative z-10 text-sm md:text-base">
              Know More →
            </span>
            <i className="ti-angle-right relative z-10 transform transition-transform duration-300 group-hover:translate-x-1"></i>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
