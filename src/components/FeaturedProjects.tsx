import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Tag } from 'lucide-react';
import { featuredProjects, Project } from '../data/content';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
  onViewAllProjects?: () => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-gold/20 text-rotary-amber text-xs font-bold uppercase tracking-wider mb-3"
            >
              <span>ACTION IN VENGURLA</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight"
            >
              Featured Projects
            </motion.h2>
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onClick={() => onSelectProject(featuredProjects[0])}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-rotary-ocean hover:text-rotary-navy transition-colors group self-start md:self-auto"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </motion.button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Zoom Effect */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rotary-navy/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-rotary-navy shadow">
                    <Tag className="w-3 h-3 text-rotary-gold" />
                    <span>{project.category}</span>
                  </div>

                  {/* Impact Metric Pill */}
                  <div className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white bg-rotary-navy/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">
                    ✨ {project.impactMetrics}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-2">
                    <MapPin className="w-3.5 h-3.5 text-rotary-ocean shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </div>

                  <h3 className="text-xl font-bold text-rotary-navy font-serif mb-2 group-hover:text-rotary-ocean transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => onSelectProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-rotary-navy hover:text-white hover:border-rotary-navy text-xs sm:text-sm font-bold tracking-wide uppercase transition-all duration-200 shadow-sm"
                >
                  <span>View Project</span>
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
