import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Trophy, Globe2, HeartHandshake } from 'lucide-react';

export const OurImpact: React.FC = () => {
  return (
    <section id="impact" className="py-20 sm:py-28 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider mb-3"
          >
            <span>MEASURABLE CHANGE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight mb-4"
          >
            Our Impact in Numbers
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            Every project undertaken leaves a lasting footprint across Vengurla’s villages and coastal hamlets.
          </motion.p>
        </div>

        {/* Visual Progress Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:border-rotary-gold transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-rotary-light rounded-2xl text-rotary-ocean">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Tracked Impact</p>
                <h3 className="text-3xl font-extrabold font-serif text-rotary-navy">100+</h3>
              </div>
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-2">Projects Completed</h4>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '92%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="bg-rotary-ocean h-full rounded-full"
              />
            </div>
            <p className="text-xs text-slate-500">92% focused on rural healthcare & mangroves</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:border-rotary-gold transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-rose-100 rounded-2xl text-rose-600">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Humanitarian</p>
                <h3 className="text-3xl font-extrabold font-serif text-rotary-navy">5,000+</h3>
              </div>
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-2">Lives Impacted</h4>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '88%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.2 }}
                className="bg-rose-500 h-full rounded-full"
              />
            </div>
            <p className="text-xs text-slate-500">Free medical care & literacy support</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:border-rotary-gold transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-amber-100 rounded-2xl text-amber-600">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Geographic Scope</p>
                <h3 className="text-3xl font-extrabold font-serif text-rotary-navy">24+</h3>
              </div>
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-2">Communities Served</h4>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '95%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="bg-rotary-gold h-full rounded-full"
              />
            </div>
            <p className="text-xs text-slate-500">Across Vengurla & Sindhudurg coast</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:border-rotary-gold transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Excellence</p>
                <h3 className="text-3xl font-extrabold font-serif text-rotary-navy">15+</h3>
              </div>
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-2">Awards & Recognition</h4>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '85%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.4 }}
                className="bg-purple-600 h-full rounded-full"
              />
            </div>
            <p className="text-xs text-slate-500">District 3170 Best Club Accolades</p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
