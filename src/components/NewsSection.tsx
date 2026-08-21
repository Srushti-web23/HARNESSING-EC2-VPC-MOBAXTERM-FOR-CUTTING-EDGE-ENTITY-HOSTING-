import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, Calendar, Clock, ArrowRight } from 'lucide-react';
import { clubNews, NewsItem } from '../data/content';

interface NewsSectionProps {
  onSelectNews: (news: NewsItem) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onSelectNews }) => {
  return (
    <section id="news" className="py-20 sm:py-28 bg-slate-50 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider mb-3"
          >
            <Newspaper className="w-3.5 h-3.5 text-rotary-ocean" />
            <span>LATEST ANNOUNCEMENTS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight mb-4"
          >
            News & Press Releases
          </motion.h2>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {clubNews.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-4">
                  <span className="px-3 py-1 bg-rotary-light text-rotary-navy font-bold rounded-full">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-rotary-ocean" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-3">
                  <Calendar className="w-3.5 h-3.5 text-rotary-gold" />
                  <span>{article.date}</span>
                </div>

                <h3 className="text-xl font-bold font-serif text-rotary-navy mb-3 group-hover:text-rotary-ocean transition-colors">
                  {article.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {article.snippet}
                </p>
              </div>

              <div>
                <button
                  onClick={() => onSelectNews(article)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-50 hover:bg-rotary-navy hover:text-white text-slate-800 text-xs sm:text-sm font-bold tracking-wide uppercase transition-all"
                >
                  <span>Read Full Article</span>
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
