import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Target, Eye, ShieldCheck, ArrowRight } from 'lucide-react';
import { siteImages } from '../data/siteImages';

interface AboutSectionProps {
  onOpenStoryModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenStoryModal }) => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 via-rotary-light/30 to-slate-50 relative overflow-hidden">

      {/* Subtle Wave SVG Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="0,0 C30,40 70,10 100,50 L100,100 L0,100 Z" fill="currentColor" className="text-rotary-sky" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Column 1: Image Showcase with Coastal Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={siteImages.aboutStory}
                alt="Rotary Vengurla Members Community Work"
                className="w-full h-[400px] sm:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rotary-navy/70 via-transparent to-transparent" />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 sm:p-6 bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-rotary-navy flex items-center justify-center shrink-0">
                    <img
                      src={siteImages.rotaryWheelBadge}
                      alt="Rotary Badge"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-rotary-navy text-sm sm:text-base">
                      Chartered Rotary District 3170
                    </h4>
                    <p className="text-xs text-slate-600 font-medium">
                      Serving Vengurla Beach & Rural Coastal Hamlets
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Decorative Gold Badge */}
            <div className="absolute -top-6 -right-6 hidden sm:flex flex-col items-center justify-center w-28 h-28 bg-rotary-gold text-slate-950 rounded-full shadow-xl font-bold font-serif text-center p-2 border-4 border-white transform rotate-6">
              <span className="text-xl leading-none">100%</span>
              <span className="text-[10px] uppercase tracking-wider">Service First</span>
            </div>
          </motion.div>

          {/* Column 2: Story & Mission / Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-rotary-ocean" />
              <span>ABOUT ROTARY VENGURLA</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight leading-tight">
              Serving Vengurla, Creating Change
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Nestled along the pristine Konkan coast of Sindhudurg, Rotary Club of Vengurla brings together passionate local professionals, business leaders, and community volunteers united under Rotary’s motto: <strong className="text-rotary-navy">Service Above Self</strong>.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-rotary-light flex items-center justify-center text-rotary-ocean mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-rotary-navy text-base mb-1">
                  Our Mission
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-normal">
                  Provide service to others, promote integrity, and advance world understanding, goodwill, and peace in coastal Konkan.
                </p>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-rotary-gold/20 flex items-center justify-center text-rotary-amber mb-3">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-rotary-navy text-base mb-1">
                  Our Vision
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-normal">
                  A prosperous, ecologically thriving Vengurla where every citizen has access to healthcare, education, and clean water.
                </p>
              </div>
            </div>

            {/* Key Commitment Pillars */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700 pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-rotary-ocean" />
                <span>Transparent Stewardship</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-rotary-ocean" />
                <span>Youth & Women Empowerment</span>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-2">
              <button
                onClick={onOpenStoryModal}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-rotary-navy hover:bg-rotary-ocean rounded-full shadow-lg transition-all duration-200 group"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
