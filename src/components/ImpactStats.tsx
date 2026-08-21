import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Heart, Users, Clock } from 'lucide-react';

const CounterNumber: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const statsData = [
  {
    icon: <Award className="w-8 h-8 text-rotary-gold" />,
    numericValue: 100,
    suffix: "+",
    label: "Projects Completed",
    description: "In health, ecology & education",
    delay: 0.1
  },
  {
    icon: <Heart className="w-8 h-8 text-rotary-sky" />,
    numericValue: 5000,
    suffix: "+",
    label: "Lives Impacted",
    description: "Across rural Vengurla hamlets",
    delay: 0.2
  },
  {
    icon: <Users className="w-8 h-8 text-rotary-gold" />,
    numericValue: 50,
    suffix: "+",
    label: "Volunteers",
    description: "Dedicated Rotarians & youth",
    delay: 0.3
  },
  {
    icon: <Clock className="w-8 h-8 text-rotary-sky" />,
    numericValue: 100,
    suffix: "+",
    label: "Years of Service",
    description: "Rotary International heritage",
    delay: 0.4
  }
];

export const ImpactStats: React.FC = () => {
  return (
    <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-20 mb-16">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 lg:p-10 backdrop-blur-lg">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: stat.delay }}
              className={`flex flex-col items-center sm:items-start text-center sm:text-left p-2 sm:p-4 rounded-2xl hover:bg-slate-50/80 transition-all duration-300 group ${
                index > 0 ? 'pt-6 lg:pt-2' : ''
              }`}
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-rotary-light/60 group-hover:bg-rotary-gold/20 group-hover:scale-110 transition-all duration-300 mb-4 shadow-sm">
                {stat.icon}
              </div>

              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight mb-1">
                <CounterNumber target={stat.numericValue} suffix={stat.suffix} />
              </div>

              <h3 className="text-sm sm:text-base font-bold text-slate-800 tracking-wide mb-1">
                {stat.label}
              </h3>

              <p className="text-xs sm:text-sm text-slate-500 font-normal">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
