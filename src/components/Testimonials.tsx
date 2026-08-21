import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { siteImages } from '../data/siteImages';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = siteImages.testimonials;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider mb-3"
          >
            <Quote className="w-3.5 h-3.5 text-rotary-ocean" />
            <span>COMMUNITY VOICES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight mb-4"
          >
            What Vengurla Says
          </motion.h2>
        </div>

        {/* Carousel Card */}
        <div className="relative bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-xl overflow-hidden">

          <Quote className="absolute top-6 right-6 w-24 h-24 text-rotary-sky/15 -z-0 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12"
            >
              {/* Person Image */}
              <div className="relative shrink-0">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-rotary-gold to-rotary-ocean shadow-xl">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-rotary-navy text-rotary-gold p-2 rounded-full shadow">
                  <Star className="w-4 h-4 fill-rotary-gold text-rotary-gold" />
                </div>
              </div>

              {/* Quote & Info */}
              <div className="space-y-4 text-center md:text-left">
                <p className="text-slate-700 text-lg sm:text-xl font-serif italic leading-relaxed">
                  "{testimonials[currentIndex].quote}"
                </p>

                <div>
                  <h3 className="font-serif font-bold text-xl text-rotary-navy">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rotary-ocean">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-200">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'w-8 bg-rotary-navy' : 'w-2.5 bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white hover:bg-rotary-navy hover:text-white border border-slate-200 text-slate-800 flex items-center justify-center transition shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white hover:bg-rotary-navy hover:text-white border border-slate-200 text-slate-800 flex items-center justify-center transition shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
