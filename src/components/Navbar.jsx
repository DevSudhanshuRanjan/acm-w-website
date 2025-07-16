import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FuzzyText from "./FuzzyText";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  // Close menu when clicking outside the nav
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
    <nav className="navbar-container fixed inset-x-0 top-0 z-50 backdrop-blur-2xl bg-black/60 text-white">
      <div className="flex items-center justify-between px-5 py-3">
        <Link to="/" className="text-lg font-semibold ">
          <FuzzyText
            baseIntensity={0}
            hoverIntensity={0.1}
            enableHover={true}
            fontSize="clamp(2rem, 2vw, 6rem)"
            color="#fff"
          >
            UPES ACM-W
          </FuzzyText>
        </Link>
        {/* desktop links */}
        <ul className="hidden gap-8 sm:flex">
         
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/team">Team</Link>
          </li>
          <li>
            <Link to="/gallery">Gallery</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* hamburger */}
        <button
          onClick={toggleMenu}
          className="sm:hidden flex flex-col gap-[3px] p-2 "
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-5 bg-current transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-[4px]" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-current transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-current transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-[4px]" : ""
            }`}
          />
        </button>
      </div>

      {/* mobile links */}
      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {[
          ["About", "/about"],
          ["Team", "/team"],
          ["Gallery", "/gallery"],
          ["Contact", "/contact"],
        ].map(([label, href]) => (
          <Link
            key={href}
            to={href}
            onClick={closeMenu}
            className="block px-4 py-3 text-base font-medium "
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
