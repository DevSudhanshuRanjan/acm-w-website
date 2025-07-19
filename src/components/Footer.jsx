import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowBackToTop(true);
            } else {
                setShowBackToTop(false);
            }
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
        { name: 'Membership', path: '/membership' },
        { name: 'Team', path: '/team' },
        { name: 'Contact', path: '/contact' }
    ];

    const socialLinks = [
        {
            name: 'Instagram',
            icon: '📷',
            url: 'https://instagram.com/upesacmw',
            color: 'from-pink-500 to-purple-500',
            hoverColor: 'hover:shadow-pink-500/25'
        },
        {
            name: 'LinkedIn',
            icon: '💼',
            url: 'https://linkedin.com/company/upesacmw',
            color: 'from-blue-500 to-cyan-500',
            hoverColor: 'hover:shadow-blue-500/25'
        },
        {
            name: 'Twitter',
            icon: '🐦',
            url: 'https://twitter.com/upesacmw',
            color: 'from-cyan-500 to-blue-500',
            hoverColor: 'hover:shadow-cyan-500/25'
        },
        {
            name: 'GitHub',
            icon: '💻',
            url: 'https://github.com/upesacmw',
            color: 'from-gray-500 to-slate-500',
            hoverColor: 'hover:shadow-gray-500/25'
        },
        {
            name: 'Facebook',
            icon: '📘',
            url: 'https://facebook.com/upesacmw',
            color: 'from-blue-600 to-indigo-600',
            hoverColor: 'hover:shadow-blue-600/25'
        }
    ];

    return (
        <footer className="relative bg-black text-white overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-8">
                {/* Main Footer Content */}
                <div className="grid lg:grid-cols-3 gap-12 mb-12">

                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <div className="group cursor-pointer">
                            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-300">
                                UPES ACM-W
                            </h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-6 group-hover:w-32 transition-all duration-300"></div>
                        </div>

                        <p className="text-gray-300 text-base leading-relaxed mb-6 hover:text-white transition-colors duration-300">
                            Empowering women in technology while promoting practical technological knowledge
                            in young university students. Building the future, one coder at a time.
                        </p>

                        {/* Social Media Links */}
                        <div className="flex flex-wrap gap-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group relative w-12 h-12 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:rotate-12 ${social.hoverColor} hover:shadow-2xl`}
                                    style={{
                                        animation: `fadeInUp 0.8s ease-out ${0.1 * index}s both`
                                    }}
                                >
                                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">
                                        {social.icon}
                                    </span>
                                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 rounded-xl transition-all duration-300"></div>

                                    {/* Tooltip */}
                                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                                        {social.name}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-1">
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-6 relative">
                            Quick Links
                            <div className="absolute -bottom-2 left-0 w-16 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                        </h3>

                        <nav className="space-y-3">
                            {navigationLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.path}
                                    className="group flex items-center text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2"
                                    style={{
                                        animation: `fadeInLeft 0.8s ease-out ${0.1 * index}s both`
                                    }}
                                >
                                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></div>
                                    <span className="font-medium group-hover:font-semibold transition-all duration-300">
                                        {link.name}
                                    </span>
                                    <div className="ml-2 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300">
                                        →
                                    </div>
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-1">
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-6 relative">
                            Get In Touch
                            <div className="absolute -bottom-2 left-0 w-16 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                        </h3>

                        <div className="space-y-4">
                            <div className="group flex items-start space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-purple-900/20 hover:to-pink-900/20 transition-all duration-300">
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                    📧
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Email</p>
                                    <a href="mailto:upesacmw@gmail.com" className="text-white hover:text-purple-300 transition-colors duration-300 font-medium">
                                        upesacmw@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="group flex items-start space-x-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-900/20 hover:to-cyan-900/20 transition-all duration-300">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                    📍
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">Address</p>
                                    <p className="text-white group-hover:text-cyan-300 transition-colors duration-300 font-medium">
                                        UPES Campus, Dehradun<br />Uttarakhand, India
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Separator Line */}
                <div className="relative mb-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="text-center">
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed hover:text-white transition-colors duration-300">
                        Copyright © {new Date().getFullYear()} All rights reserved |
                        Designed and Developed by{" "}
                        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold hover:from-pink-400 hover:to-purple-400 transition-all duration-300">
                            UPES ACM-W Web Development Team
                        </span>
                    </p>
                </div>

                {/* Back to Top Button */}
                <button
                    onClick={scrollToTop}
                    className={`fixed bottom-6 right-6 z-50 group w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-500 hover:scale-110 hover:shadow-purple-500/50 ${showBackToTop
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-16 opacity-0 pointer-events-none'
                        }`}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10 text-white text-xl group-hover:scale-110 transition-transform duration-300 animate-bounce">
                        ↑
                    </span>

                    {/* Ripple Effect */}
                    <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 opacity-100 group-hover:opacity-0 transition-all duration-300"></div>

                    {/* Tooltip */}
                    <div className="absolute -top-12 right-0 bg-gray-800 text-white text-xs px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                        Back to Top
                    </div>
                </button>
            </div>
        </footer>
    );
};

export default Footer;