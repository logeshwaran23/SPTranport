import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS_METRICS } from '../data/transportData';

interface CountUpProps {
  target: number;
  suffix: string;
  trigger: boolean;
}

const CountUpNumber: React.FC<CountUpProps> = ({ target, suffix, trigger }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let startTime: number | null = null;
    const duration = 1200;

    let rafId = 0;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [trigger, target]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
};

export const StatsTickerSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });

  return (
    <section className="relative py-8 sm:py-12">
      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS_METRICS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md p-5 sm:p-6 overflow-hidden group hover:border-emerald-400/35 transition-colors"
            >
              <div
                aria-hidden="true"
                className={`absolute -right-6 -top-6 w-20 h-20 rounded-full blur-2xl opacity-30 transition-opacity group-hover:opacity-60 ${
                  stat.accent === 'emerald' ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              <div
                className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                  stat.accent === 'emerald' ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                <CountUpNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  trigger={isInView}
                />
              </div>
              <p className="mt-1.5 text-sm sm:text-base font-bold text-white">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

