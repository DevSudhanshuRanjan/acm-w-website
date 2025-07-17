import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import FuzzyText from "./FuzzyText";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();

  const getCurrentPageName = () => {
    const path = location.pathname;
    if (path === "/") return "Home";
    if (path === "/about") return "About";
    if (path === "/team") return "Team";
    if (path === "/gallery") return "Gallery";
    if (path === "/contact") return "Contact";
    return "Home";
  };

  const currentPage = getCurrentPageName();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest(".navbar-container")) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMenuOpen]);

  return (
    <nav className="navbar-container fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="relative">
        <div 
          className={`relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-full shadow-2xl shadow-black/20 transition-all duration-500 ease-out ${
            isHovered ? "scale-100" : "scale-95"
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={`flex items-center transition-all duration-500 ease-out ${
            isHovered 
              ? "justify-between px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2.5" 
              : "justify-center px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2"
          }`}>
            <Link to="/" className="flex-shrink-0 z-10 relative flex items-center space-x-2 sm:space-x-3">
              <FuzzyText
                baseIntensity={0}
                hoverIntensity={0.1}
                enableHover={true}
                fontSize={isHovered ? "clamp(1.2rem, 2.5vw, 2.5rem)" : "clamp(1rem, 2vw, 2.2rem)"}
                color="#fff"
              >
                UPES ACM-W
              </FuzzyText>

              <div className={`flex items-center space-x-1.5 sm:space-x-2 transition-all duration-500 ease-out ${
                isHovered ? "opacity-60 scale-90" : "opacity-100 scale-100"
              }`}>
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse" />
                <span className="text-white/80 text-xs sm:text-sm font-medium tracking-wide">
                  {currentPage}
                </span>
              </div>
            </Link>

            <div className={`hidden md:flex items-center space-x-0.5 transition-all duration-500 ease-out ${
              isHovered 
                ? "opacity-100 translate-x-0 pointer-events-auto w-auto" 
                : "opacity-0 translate-x-8 pointer-events-none w-0 overflow-hidden"
            }`}>
              {[
                ["About", "/about"],
                ["Team", "/team"],
                ["Gallery", "/gallery"],
                ["Contact", "/contact"],
              ].map(([label, href], index) => (
                <Link
                  key={href}
                  to={href}
                  className={`relative px-3 py-1.5 text-sm font-medium transition-all duration-300 rounded-full hover:bg-white/10 group ${
                    location.pathname === href 
                      ? "text-white bg-white/10 shadow-lg" 
                      : "text-white/90 hover:text-white"
                  }`}
                  style={{
                    transitionDelay: `${index * 50}ms`
                  }}
                >
                  <span className="relative z-10">{label}</span>
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 transition-opacity duration-300 ${
                    location.pathname === href ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`} />
                </Link>
              ))}
            </div>

            <button
              onClick={toggleMenu}
              className={`md:hidden relative z-10 p-1.5 sm:p-2 rounded-full hover:bg-white/10 transition-all duration-300 ${
                isHovered ? "opacity-100" : "opacity-100"
              }`}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 flex flex-col justify-center items-center">
                <span
                  className={`block h-0.5 w-4 sm:w-5 bg-white transition-all duration-300 ${
                    isMenuOpen ? "rotate-45 translate-y-[1px]" : "-translate-y-1"
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 sm:w-5 bg-white transition-all duration-300 ${
                    isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 sm:w-5 bg-white transition-all duration-300 ${
                    isMenuOpen ? "-rotate-45 -translate-y-[1px]" : "translate-y-1"
                  }`}
                />
              </div>
            </button>
          </div>

          <div
            className={`md:hidden absolute top-full left-0 right-0 mt-2 transition-all duration-300 ${
              isMenuOpen 
                ? "opacity-100 translate-y-0 pointer-events-auto" 
                : "opacity-0 -translate-y-4 pointer-events-none"
            }`}
          >
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl shadow-black/20 overflow-hidden">
              {[
                ["About", "/about"],
                ["Team", "/team"],
                ["Gallery", "/gallery"],
                ["Contact", "/contact"],
              ].map(([label, href], index) => (
                <Link
                  key={href}
                  to={href}
                  onClick={closeMenu}
                  className={`block px-5 py-3 text-base font-medium transition-all duration-300 ${
                    location.pathname === href 
                      ? "text-white bg-white/10 border-l-4 border-blue-400" 
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  } ${index !== 3 ? "border-b border-white/10" : ""}`}
                  style={{
                    transitionDelay: `${index * 50}ms`
                  }}
                >
                  <span className="flex items-center space-x-3">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      location.pathname === href ? "bg-blue-400" : "bg-white/50"
                    }`} />
                    <span>{label}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
          onClick={closeMenu}
        />
      )}
    </nav>
  );
};

export default Navbar;