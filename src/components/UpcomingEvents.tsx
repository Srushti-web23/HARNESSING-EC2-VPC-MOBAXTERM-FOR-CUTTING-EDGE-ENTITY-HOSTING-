import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Calendar, ArrowRight } from 'lucide-react';
import { upcomingEvents, EventItem } from '../data/content';

interface UpcomingEventsProps {
  onSelectEvent: (event: EventItem) => void;
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ onSelectEvent }) => {
  return (
    <section id="events" className="py-20 sm:py-28 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider mb-3"
          >
            <Calendar className="w-3.5 h-3.5 text-rotary-ocean" />
            <span>COMMUNITY CALENDAR</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight mb-4"
          >
            Upcoming Events
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            Mark your calendar and participate in our upcoming community service drives across Vengurla.
          </motion.p>
        </div>

        {/* 3 Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upcomingEvents.map((evt, idx) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Date Block + Category Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-rotary-navy text-white rounded-2xl shadow-md group-hover:bg-rotary-ocean transition-colors">
                    <span className="text-xl sm:text-2xl font-black font-serif text-rotary-gold leading-none">
                      {evt.day}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-0.5">
                      {evt.month}
                    </span>
                  </div>

                  <span className="px-3 py-1 bg-white text-rotary-navy text-xs font-bold rounded-full shadow border border-slate-200">
                    {evt.category}
                  </span>
                </div>

                {/* Event Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-rotary-navy font-serif mb-4 group-hover:text-rotary-ocean transition-colors">
                  {evt.title}
                </h3>

                {/* Location & Time Info */}
                <div className="space-y-2 text-xs sm:text-sm text-slate-600 font-medium mb-6">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-rotary-gold shrink-0 mt-0.5" />
                    <span>{evt.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-rotary-sky shrink-0" />
                    <span>{evt.time}</span>
                  </div>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {evt.description}
                </p>
              </div>

              {/* View Details Button */}
              <div>
                <button
                  onClick={() => onSelectEvent(evt)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white border border-slate-200 text-slate-800 group-hover:bg-rotary-gold group-hover:text-slate-950 group-hover:border-rotary-gold text-xs sm:text-sm font-bold tracking-wide uppercase transition-all duration-200 shadow-sm"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
