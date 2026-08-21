import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, HeartHandshake, Building2, ArrowRight } from 'lucide-react';

interface GetInvolvedCTAProps {
  onOpenActionModal: (type: 'member' | 'volunteer' | 'partner') => void;
}

export const GetInvolvedCTA: React.FC<GetInvolvedCTAProps> = ({ onOpenActionModal }) => {
  return (
    <section id="get-involved" className="py-20 sm:py-28 bg-coastal-gradient text-white relative overflow-hidden">

      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rotary-sky/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rotary-gold/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-rotary-gold/30 text-rotary-gold text-xs font-bold uppercase tracking-widest mb-4"
          >
            <span>JOIN OUR MISSION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight mb-4"
          >
            Be a Part of the Change
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-200 text-base sm:text-xl leading-relaxed"
          >
            Join hands with us to create a better tomorrow for Vengurla.
          </motion.p>
        </div>

        {/* 3 Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1: Become a Member */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-rotary-gold text-slate-950 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <UserPlus className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold font-serif text-white mb-2">
                Become a Member
              </h3>

              <p className="text-rotary-gold font-semibold text-sm mb-3">
                "Join our Rotary family"
              </p>

              <p className="text-slate-200 text-sm leading-relaxed mb-8">
                Connect with passionate leaders, expand your network, and lead impactful community programs in Sindhudurg.
              </p>
            </div>

            <button
              onClick={() => onOpenActionModal('member')}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-rotary-gold text-slate-950 font-bold text-sm tracking-wider uppercase hover:bg-amber-400 shadow-xl transition-all"
            >
              <span>Apply for Membership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Card 2: Volunteer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-rotary-sky text-slate-950 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold font-serif text-white mb-2">
                Volunteer
              </h3>

              <p className="text-rotary-sky font-semibold text-sm mb-3">
                "Give your time & skills"
              </p>

              <p className="text-slate-200 text-sm leading-relaxed mb-8">
                Participate in weekend health camps, mangrove drives, blood donation events, and youth mentoring.
              </p>
            </div>

            <button
              onClick={() => onOpenActionModal('volunteer')}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-white text-rotary-navy font-bold text-sm tracking-wider uppercase hover:bg-slate-100 shadow-xl transition-all"
            >
              <span>Join as Volunteer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Card 3: Partner With Us */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -8 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold font-serif text-white mb-2">
                Partner With Us
              </h3>

              <p className="text-amber-300 font-semibold text-sm mb-3">
                "Create greater impact"
              </p>

              <p className="text-slate-200 text-sm leading-relaxed mb-8">
                CSR collaborations, institutional partnerships, and co-funding sustainable development projects in Vengurla.
              </p>
            </div>

            <button
              onClick={() => onOpenActionModal('partner')}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-rotary-gold text-slate-950 font-bold text-sm tracking-wider uppercase hover:bg-amber-400 shadow-xl transition-all"
            >
              <span>Partner With Rotary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
