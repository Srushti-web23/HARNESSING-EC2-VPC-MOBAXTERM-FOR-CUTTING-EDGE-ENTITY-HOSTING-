import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, ShieldCheck, Heart } from 'lucide-react';
import { siteImages } from '../data/siteImages';

interface HeroProps {
  onExploreProjects: () => void;
  onGetInvolved: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onGetInvolved }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20">

      {/* Background Image with Parallax Scale Effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'easeOut', repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteImages.hero}')` }}
      />

      {/* Dark Coastal Blue Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-rotary-navy/95 via-rotary-blue/80 to-rotary-navy/90" />

      {/* Coastal Waves Subtle Decorative Element */}
      <div className="absolute inset-x-0 bottom-0 z-20 pointer-events-none overflow-hidden leading-none">
        <svg
          className="relative block w-full h-12 sm:h-20 text-slate-50"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,-40 500,50 C650,140 900,10 1200,40 L1200,120 L0,120 Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 sm:pt-12 pb-24">
        <div className="max-w-3xl text-left">

          {/* Small Label: SERVICE ABOVE SELF */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-rotary-gold/40 text-rotary-gold text-xs sm:text-sm font-bold tracking-widest uppercase mb-6 shadow-inner"
          >
            <Compass className="w-4 h-4 text-rotary-gold animate-spin-slow" />
            <span>SERVICE ABOVE SELF</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white font-serif tracking-tight leading-[1.15] mb-6"
          >
            TOGETHER, WE SERVE.<br />
            TOGETHER, WE CHANGE<br />
            <span className="text-rotary-gold drop-shadow-md underline decoration-rotary-sky/40 underline-offset-8">
              VENGURLA.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-base sm:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl mb-8 sm:mb-10 drop-shadow"
          >
            Building a healthier, greener and stronger community through service and compassion across coastal Sindhudurg.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onExploreProjects}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-slate-950 bg-gradient-to-r from-rotary-gold via-amber-400 to-amber-500 hover:from-amber-400 hover:to-rotary-gold rounded-full shadow-xl hover:shadow-rotary-gold/30 transform hover:-translate-y-1 transition-all duration-200 group"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onGetInvolved}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-full shadow-lg hover:border-rotary-gold transition-all duration-200 group"
            >
              <Heart className="w-5 h-5 text-rotary-gold group-hover:scale-110 transition-transform" />
              <span>Get Involved</span>
            </button>
          </motion.div>

          {/* Quick Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300 font-medium"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rotary-sky" />
              <span>District 3170 Club</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-rotary-gold" />
              <span>Vengurla, Maharashtra</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Active Community Projects</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
