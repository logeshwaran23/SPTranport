import React, { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, ShieldCheck, Sprout } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/business';
import { CORRIDOR_ROUTES, type CorridorRoute } from '../data/transportData';
import { LogisticsGlobe } from '../components/three/LogisticsGlobe';

interface HeroSectionProps {
  onOpenBooking: (presetVehicle?: string, presetDrop?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  const [selectedRoute, setSelectedRoute] = useState<CorridorRoute | null>(
    CORRIDOR_ROUTES[0]
  );

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-34 sm:pb-24 overflow-hidden bg-grid-pattern"
    >
      {/* Ambient radial spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-emerald-500/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-32 w-[480px] h-[480px] rounded-full bg-amber-500/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Kinetic Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Live Operational Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-emerald-300">
                Tirupattur • All-TN Coverage
              </span>
              <span className="text-xs text-slate-400 border-l border-white/15 pl-2.5">
                24/7 Dispatch
              </span>
            </motion.div>

            {/* Bold Kinetic Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              15+ Years Moving{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300">
                Tamil Nadu’s Harvest
              </span>{' '}
              — Safely &amp; On Time
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              Dedicated agricultural goods, fresh produce, and commercial fleet
              dispatch from <strong className="text-white">Tirupattur</strong> to
              Chennai, Bengaluru, Coimbatore, Salem, and Madurai. Built for
              farmers, mandi traders, and wholesale businesses.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-base shadow-[0_0_35px_-8px_rgba(16,185,129,0.65)] transition-all cursor-pointer"
              >
                Book a Vehicle
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-base backdrop-blur-md transition-all"
              >
                <Phone className="w-5 h-5 text-amber-400" />
                Call {BUSINESS_CONFIG.phoneDisplay}
              </a>
            </motion.div>

            {/* Trust Micro-Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-5 pt-3 text-xs sm:text-sm text-slate-400"
            >
              <div className="flex items-center gap-2">
                <Sprout className="w-4 h-4 text-emerald-400" />
                <span>Fresh Produce Tarpaulin Care</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Verified Local Drivers</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Live 3D Route Network Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <Suspense
              fallback={
                <div className="w-full h-[380px] sm:h-[440px] lg:h-[520px] rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs text-slate-400">Loading 3D Route Hub...</p>
                  </div>
                </div>
              }
            >
              <LogisticsGlobe
                selectedRoute={selectedRoute}
                onSelectRoute={setSelectedRoute}
              />
            </Suspense>

            {/* Interactive Corridor Quick-Select Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {CORRIDOR_ROUTES.map((route) => {
                const active = selectedRoute?.id === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setSelectedRoute(route)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {route.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
