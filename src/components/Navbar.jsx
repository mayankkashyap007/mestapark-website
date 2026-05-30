import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
 { label: 'Home', href: '#home' },
 { label: 'Services', href: '#services' },
 { label: 'About', href: '#about' },
 { label: 'Technologies', href: '#technologies' },
 { label: 'Contact', href: '#contact' },
];

const Navbar = ({ scrollY }) => {
 const [mobileOpen, setMobileOpen] = useState(false);
 const isScrolled = scrollY > 60;

 return (
 <nav
 className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-blur ${
 isScrolled
 ? 'bg-white/95 border-b border-gray-200 shadow-md shadow-gray-200/50'
 : 'bg-white/90 border-b border-gray-100'
 }`}
 >
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <div className="flex items-center justify-between h-20">
 {/* Logo */}
 <a href="#home" className="flex items-center gap-3 group">
 <img
 src="/logo.png"
 alt="Mestapark Digital Technologies"
 className="h-16 w-auto object-contain"
 />
 </a>

 {/* Desktop Nav */}
 <div className="hidden md:flex items-center gap-8">
 {navLinks.map((link) => (
 <a
 key={link.label}
 href={link.href} className="relative font-body text-sm font-medium text-gray-700 hover:text-violet-600 transition-colors duration-300 group"
 >
 {link.label}
 <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-violet-600 to-cyan-500 group-hover:w-full transition-all duration-300" />
 </a>
 ))}
 <a
 href="#contact" className="btn-shimmer px-5 py-2 rounded-full text-sm font-semibold font-body text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-lg hover:shadow-violet-500/30 transition-all duration-300"
 >
 Get Started
 </a>
 </div>

 {/* Mobile menu btn */}
 <button
 onClick={() => setMobileOpen(!mobileOpen)}
 className="md:hidden text-violet-600 hover:text-violet-800 transition-colors"
 >
 {mobileOpen ? <X size={24} /> : <Menu size={24} />}
 </button>
 </div>
 </div>

 {/* Mobile Menu */}
 <div
 className={`md:hidden transition-all duration-300 overflow-hidden ${
 mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
 }`}
 >
 <div className="bg-white border-t border-gray-100 px-4 py-4 space-y-3 shadow-lg">
 {navLinks.map((link) => (
 <a
 key={link.label}
 href={link.href} onClick={() => setMobileOpen(false)}
 className="block font-body text-sm font-medium text-gray-700 hover:text-violet-600 py-2 transition-colors border-b border-gray-50"
 >
 {link.label}
 </a>
 ))}
 <a
 href="#contact" onClick={() => setMobileOpen(false)}
 className="block text-center px-5 py-2 rounded-full text-sm font-semibold font-body text-white bg-gradient-to-r from-violet-600 to-cyan-500 mt-2"
 >
 Get Started
 </a>
 </div>
 </div>
 </nav>
 );
};

export default Navbar;
