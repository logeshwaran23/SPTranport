import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Navigation, Truck } from 'lucide-react';
import { CORRIDOR_ROUTES } from '../data/transportData';

interface RoutesSectionProps {
  onBookRoute: (dropLocation: string) => void;
}

export const RoutesSection: React.FC<RoutesSectionProps> = ({ onBookRoute }) => {
  return (
    <section id="routes" className="relative py-16 sm:py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
              Active Express Corridors
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Tirupattur to Major Tamil Nadu &amp; Bengaluru Markets
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base">
              Scheduled dawn market runs and dedicated full-load dispatches
              connecting Tirupattur farms and traders to South India’s busiest
              mandis.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300">
            <Navigation className="w-4 h-4 text-emerald-400" />
            <span>Custom pickup across Vaniyambadi, Ambur &amp; Krishnagiri</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORRIDOR_ROUTES.map((route, idx) => (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md p-6 flex flex-col justify-between hover:border-emerald-400/35 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${
                      route.accent === 'emerald'
                        ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                        : 'bg-amber-500/15 border-amber-400/30 text-amber-300'
                    }`}
                  >
                    {route.distanceKm} km Corridor
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    {route.transitWindow}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{route.name}</h3>
                <p className="text-xs font-medium text-emerald-400 mt-0.5">
                  {route.hub}
                </p>

                <div className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300">
                  <p>
                    <span className="text-slate-400">Dispatch: </span>
                    {route.frequency}
                  </p>
                  <p>
                    <span className="text-slate-400">Primary Cargo: </span>
                    {route.primaryCargo}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onBookRoute(
                    route.id === 'bengaluru' ? 'Bengaluru' : route.name
                  )
                }
                className="mt-6 w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-400/40 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Truck className="w-4 h-4 text-emerald-400" />
                  Book This Corridor
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

