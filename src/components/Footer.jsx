import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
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
        { name: 'Instagram', icon: '📷', url: 'https://instagram.com/upesacmw', color: 'from-pink-500 to-purple-500', hoverColor: 'hover:shadow-pink-500/25' },
        { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/upesacmw', color: 'from-blue-500 to-cyan-500', hoverColor: 'hover:shadow-blue-500/25' },
        { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/upesacmw', color: 'from-cyan-500 to-blue-500', hoverColor: 'hover:shadow-cyan-500/25' },
        { name: 'GitHub', icon: '💻', url: 'https://github.com/upesacmw', color: 'from-gray-500 to-slate-500', hoverColor: 'hover:shadow-gray-500/25' },
        { name: 'Facebook', icon: '📘', url: 'https://facebook.com/upesacmw', color: 'from-blue-600 to-indigo-600', hoverColor: 'hover:shadow-blue-600/25' }
    ];

    return (
        <footer className="relative text-white pt-20 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 pb-8 text-center">

                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent mb-4 inline-block">
                    UPES ACM-W
                </h2>

                <p className="max-w-2xl mx-auto text-gray-300 text-base leading-relaxed mb-8">
                    Empowering women in technology. Building the future, one coder at a time.
                </p>

                <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10">
                    {navigationLinks.map((link, index) => (
                        <Link
                            key={index}
                            to={link.path}
                            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Social Media Links */}
                <div className="flex justify-center flex-wrap gap-4 mb-12">
                    {socialLinks.map((social, index) => (
                        <a
                            key={index}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group relative w-12 h-12 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:rotate-12 ${social.hoverColor} hover:shadow-2xl`}
                        >
                            <span className="text-xl">{social.icon}</span>
                            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                {social.name}
                            </div>
                        </a>
                    ))}
                </div>

                <div className="border-t border-purple-500/30 pt-8">
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Copyright © {new Date().getFullYear()} UPES ACM-W | All Rights Reserved
                        <br className="sm:hidden" />
                        <span className="hidden sm:inline"> | </span>
                        <a href="mailto:upesacmw@gmail.com" className="hover:text-white transition-colors">upesacmw@gmail.com</a>
                    </p>
                </div>
            </div>

            {/* Back to Top Button */}
            <button
                onClick={scrollToTop}
                className={`fixed bottom-6 right-6 z-50 group w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-500 hover:scale-110 hover:shadow-purple-500/50 ${showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
                    }`}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 text-white text-2xl group-hover:scale-110 transition-transform duration-300">↑</span>
                <div className="absolute -top-12 right-0 bg-gray-800 text-white text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    Back to Top
                </div>
            </button>
        </footer>
    );
};

export default Footer;