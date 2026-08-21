import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { clubLeaders, Leader } from '../data/content';

interface MeetLeadersProps {
  onSelectLeader: (leader: Leader) => void;
  onOpenAllMembersModal: () => void;
}

export const MeetLeaders: React.FC<MeetLeadersProps> = ({ onSelectLeader, onOpenAllMembersModal }) => {
  return (
    <section id="members" className="py-20 sm:py-28 bg-slate-50 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider mb-3"
            >
              <span>BOARD OF DIRECTORS</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight"
            >
              Meet Our Leaders
            </motion.h2>
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onClick={onOpenAllMembersModal}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-rotary-ocean hover:text-rotary-navy transition-colors group self-start md:self-auto"
          >
            <span>View All Members</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </motion.button>
        </div>

        {/* Leaders Grid with Circular Profile Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {clubLeaders.map((leader, idx) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => onSelectLeader(leader)}
              className="bg-white rounded-3xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center cursor-pointer group"
            >
              {/* Circular Avatar Container with Animated Ring */}
              <div className="relative mb-5">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden p-1.5 bg-gradient-to-br from-rotary-gold via-rotary-sky to-rotary-navy shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute bottom-1 right-1 px-2.5 py-0.5 bg-rotary-navy text-rotary-gold text-[10px] font-bold uppercase rounded-full border-2 border-white shadow">
                  {leader.term}
                </div>
              </div>

              {/* Leader Info */}
              <h3 className="text-xl font-serif font-bold text-rotary-navy mb-1 group-hover:text-rotary-ocean transition-colors">
                {leader.name}
              </h3>

              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-rotary-amber mb-3">
                {leader.role}
              </p>

              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-4">
                {leader.bio}
              </p>

              {/* Direct Actions */}
              <div className="mt-auto pt-3 border-t border-slate-100 w-full flex items-center justify-center gap-3 text-slate-400 group-hover:text-rotary-navy">
                <span className="text-xs font-semibold uppercase text-rotary-ocean flex items-center gap-1">
                  View Profile <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
