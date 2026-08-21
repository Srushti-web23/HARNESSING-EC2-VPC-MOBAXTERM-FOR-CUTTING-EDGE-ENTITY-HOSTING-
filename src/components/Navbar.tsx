import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  activeSection: string;
  onOpenDonate: () => void;
}

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Events', href: '#events' },
  { name: 'Members', href: '#members' },
  { name: 'Our Impact', href: '#impact' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'News', href: '#news' },
  { name: 'Get Involved', href: '#get-involved' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenDonate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 text-slate-800 border-b border-slate-100'
          : 'bg-gradient-to-b from-rotary-blue/90 via-rotary-blue/50 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo & Brand Name */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-rotary-gold rounded-lg p-1 transition"
          >
            <div className="relative flex items-center justify-center w-11 h-11 bg-gradient-to-br from-rotary-gold to-amber-600 rounded-full shadow-lg p-0.5 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-rotary-blue rounded-full flex items-center justify-center overflow-hidden p-1">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/18/Rotary_International_Logo.svg"
                  alt="Rotary Wheel Logo"
                  className="w-full h-full object-contain filter drop-shadow brightness-110"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-lg sm:text-xl font-bold tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-rotary-navy' : 'text-white'
              }`}>
                Rotary Club of Vengurla
              </span>
              <span className={`text-[10px] sm:text-xs font-semibold tracking-wider uppercase transition-colors duration-300 ${
                isScrolled ? 'text-rotary-ocean' : 'text-rotary-gold'
              }`}>
                District 3170 • Coastal Blue
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId || (activeSection === '' && sectionId === 'home');

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-1.5 text-xs lg:text-sm font-medium tracking-wide transition-colors duration-200 rounded-md ${
                    isScrolled
                      ? isActive
                        ? 'text-rotary-ocean font-semibold'
                        : 'text-slate-700 hover:text-rotary-ocean'
                      : isActive
                        ? 'text-rotary-gold font-semibold'
                        : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-rotary-gold rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action: DONATE CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenDonate}
              className="relative inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-950 bg-gradient-to-r from-rotary-gold via-amber-400 to-amber-500 hover:from-amber-400 hover:to-rotary-gold rounded-full shadow-lg hover:shadow-amber-500/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <Heart className="w-4 h-4 fill-slate-950 stroke-none animate-pulse" />
              <span>DONATE</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`xl:hidden p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-rotary-gold ${
                isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden bg-rotary-navy/98 backdrop-blur-xl border-b border-rotary-ocean/30 shadow-2xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-2">
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10 text-xs font-semibold uppercase text-rotary-gold tracking-widest">
                <span className="flex items-center gap-1.5"><Compass className="w-4 h-4" /> Navigation Menu</span>
                <span>District 3170</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center px-3 py-2.5 text-sm font-medium text-white/90 hover:text-rotary-gold hover:bg-white/5 rounded-lg transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="pt-4 mt-2 border-t border-white/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDonate();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-rotary-gold text-slate-950 font-bold uppercase text-sm rounded-xl shadow-lg hover:bg-amber-400 transition"
                >
                  <Heart className="w-4 h-4 fill-slate-950" /> Support Vengurla - Donate Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
