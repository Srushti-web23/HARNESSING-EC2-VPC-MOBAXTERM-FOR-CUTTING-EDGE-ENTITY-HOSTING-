import React from 'react';
import { motion } from 'framer-motion';
import { Trees, HeartPulse, GraduationCap, Users, Baby, ShieldAlert, ArrowRight } from 'lucide-react';
import { areasOfService } from '../data/content';

interface AreasOfServiceProps {
  onSelectService?: (serviceId: string) => void;
}

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Trees':
      return <Trees className="w-8 h-8 text-emerald-600" />;
    case 'HeartPulse':
      return <HeartPulse className="w-8 h-8 text-rose-600" />;
    case 'GraduationCap':
      return <GraduationCap className="w-8 h-8 text-amber-600" />;
    case 'Users':
      return <Users className="w-8 h-8 text-sky-600" />;
    case 'Baby':
      return <Baby className="w-8 h-8 text-purple-600" />;
    case 'ShieldAlert':
      return <ShieldAlert className="w-8 h-8 text-indigo-600" />;
    default:
      return <Users className="w-8 h-8 text-rotary-ocean" />;
  }
};

export const AreasOfService: React.FC<AreasOfServiceProps> = () => {
  return (
    <section id="services" className="py-20 sm:py-28 bg-slate-50 relative overflow-hidden">

      {/* Background Coastal Wave Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rotary-sky/10 rounded-full blur-3xl -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rotary-gold/10 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider mb-3"
          >
            <span>WHAT WE DO</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight mb-4"
          >
            Our Areas of Service
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            Addressing Vengurla’s most pressing humanitarian and ecological challenges with structured local leadership and global Rotary support.
          </motion.p>
        </div>

        {/* 6 Elegant Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areasOfService.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-card-hover border border-slate-100 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle Gold Accent line that appears on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rotary-sky via-rotary-gold to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Header with Icon and Service Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 group-hover:bg-rotary-light/70 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="text-3xl font-serif font-black text-slate-200 group-hover:text-rotary-gold/50 transition-colors">
                    {service.number}
                  </span>
                </div>

                {/* Subtitle / Tagline */}
                <span className="text-xs font-bold uppercase tracking-widest text-rotary-ocean mb-1 block">
                  "{service.tagline}"
                </span>

                {/* Card Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-rotary-navy font-serif mb-3 group-hover:text-rotary-ocean transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-rotary-navy uppercase tracking-wider group-hover:text-rotary-amber transition-colors">
                <span>Learn Initiatives</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
