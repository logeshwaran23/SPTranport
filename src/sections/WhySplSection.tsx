import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sprout, Clock, PhoneCall, MapPin, Truck } from 'lucide-react';
import { WHY_SPL_PILLARS } from '../data/transportData';
import { BUSINESS_CONFIG } from '../data/business';

const ICONS = {
  shield: ShieldCheck,
  leaf: Sprout,
  clock: Clock,
  phone: PhoneCall,
  mapPin: MapPin,
  truck: Truck,
};

interface WhySplSectionProps {
  onOpenBooking: () => void;
}

export const WhySplSection: React.FC<WhySplSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="why-spl" className="relative py-16 sm:py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400">
              Why Farmers &amp; Traders Choose SPL
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Built on 15+ Years of Tirupattur Agricultural Trust
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Fresh harvest cannot wait. Whether it is a 1.5-ton pickup of
              morning-plucked vegetables or a 12-ton grain consignment, SPL
              Transports treats every load with personal accountability.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-[0_0_30px_-8px_rgba(245,158,11,0.5)] transition-all cursor-pointer"
              >
                Request Instant Quote
              </button>
              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-all"
              >
                Speak to Dispatch
              </a>
            </div>
          </motion.div>

          {/* Right 2x2 Glassmorphic Pillar Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_SPL_PILLARS.map((pillar, idx) => {
              const Icon = ICONS[pillar.iconName];
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md p-6 hover:border-emerald-400/35 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-amber-300">
                      {pillar.highlight}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

