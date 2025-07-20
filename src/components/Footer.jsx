import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faInstagram } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
    const [footerOpacity, setFooterOpacity] = useState(1);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const footerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            setShowScrollTop(scrollY > 0);

            const distanceFromBottom = documentHeight - windowHeight - scrollY;
            const fadeDistance = 200;

            if (distanceFromBottom <= fadeDistance) {
                const opacity = Math.max(0.3, distanceFromBottom / fadeDistance);
                setFooterOpacity(1 - opacity + 0.3);
            } else {
                setFooterOpacity(0);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const navigationLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Team', path: '/team' },
        { name: 'Contact', path: '/contact' }
    ];

    const socialLinks = [
        { name: 'Instagram', icon: faInstagram, url: 'https://instagram.com/upesacmw' },
        { name: 'LinkedIn', icon: faLinkedin, url: 'https://linkedin.com/company/upesacmw' },
        { name: 'GitHub', icon: faGithub, url: 'https://github.com/upesacmw' },
    ];

    return (
        <>
            <footer
                ref={footerRef}
                className="relative text-white pt-6 sm:pt-10 pb-5 z-10 transition-opacity duration-300"
                style={{ opacity: footerOpacity }}
            >
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000]">
                    <div
                        className="absolute inset-0 opacity-30"
                        style={{
                            background: 'linear-gradient(45deg, transparent 30%, rgba(147, 51, 234, 0.1) 50%, transparent 70%)'
                        }}
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-6 sm:pb-8 text-center sm:flex sm:justify-between sm:items-center">
                    <div className="acmw-text mb-6 sm:mb-0">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent mb-3 sm:mb-4 inline-block">
                            UPES ACM-W
                        </h2>

                        <p className="max-w-2xl mx-auto text-gray-300 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
                            Empowering women in technology. Building the future, one coder at a time.
                        </p>
                    </div>

                    <nav className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-2 mb-8 sm:mb-10">
                        {navigationLinks.map((link, index) => (
                            <Link
                                key={index}
                                to={link.path}
                                className="relative text-gray-300 hover:text-white transition-colors duration-300 font-medium text-sm sm:text-base px-1 group"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}
                    </nav>

                    <div className="flex justify-center flex-wrap gap-6 sm:gap-4 mb-8 sm:mb-12">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-purple-400 transition-all duration-300 hover:scale-110"
                            >
                                <span className="text-2xl sm:text-2xl"><FontAwesomeIcon icon={social.icon} /></span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-6 sm:pb-8 text-center">
                    <div className="border-t border-purple-500/30 pt-6 sm:pt-8">
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed px-2 sm:px-0">
                            Copyright © {new Date().getFullYear()} All Rights Reserved |
                            <br className="sm:hidden" />
                            <span> </span>
                            Designed and Developed by UPES ACM-W Web Development Team
                        </p>
                    </div>
                </div>
            </footer>

            <button
                onClick={scrollToTop}
                className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 group w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:shadow-purple-500/50 ${showScrollTop ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 text-white text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-300">↑</span>
            </button>
        </>
    );
};

export default Footer;
