import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ShieldCheck, Wind, Navigation, Phone } from 'lucide-react';

export interface CattleCorridor {
  id: string;
  label: string;
  routeTitle: string;
  dropLocation: string;
  distance: string;
  duration: string;
}

export const CATTLE_CORRIDORS: CattleCorridor[] = [
  {
    id: 'salem',
    label: 'Salem Market',
    routeTitle: 'Tirupattur → Salem Cattle Market',
    dropLocation: 'Salem Cattle Market',
    distance: '135 km',
    duration: '2.5 – 3 hrs',
  },
  {
    id: 'krishnagiri',
    label: 'Krishnagiri Shandy',
    routeTitle: 'Tirupattur → Krishnagiri Cattle Shandy',
    dropLocation: 'Krishnagiri Cattle Shandy',
    distance: '48 km',
    duration: '1 – 1.2 hrs',
  },
  {
    id: 'local',
    label: 'Local Farm-to-Farm',
    routeTitle: 'Tirupattur → Vaniyambadi / Ambur / Villages',
    dropLocation: 'Local Village / Farm-to-Farm',
    distance: '10 – 40 km',
    duration: '30 – 60 mins',
  },
  {
    id: 'erode',
    label: 'Erode / Vellore',
    routeTitle: 'Tirupattur → Regional Cattle Markets',
    dropLocation: 'Erode',
    distance: '185 km',
    duration: '3.5 – 4 hrs',
  },
];

interface CowTransportSectionProps {
  onBookCowTransport: (dropLocation: string) => void;
}

const SAFETY_FEATURES = [
  {
    icon: ShieldCheck,
    text: 'Anti-slip straw & floor mat with secure steel side railings',
  },
  {
    icon: Wind,
    text: 'Open-air cross ventilation with sun & rain tarpaulin shield',
  },
  {
    icon: Navigation,
    text: 'Door-to-door farm pickup to Salem, Krishnagiri & local markets',
  },
];

export const CowTransportSection: React.FC<CowTransportSectionProps> = ({
  onBookCowTransport,
}) => {
  const [activeCorridor, setActiveCorridor] = useState<CattleCorridor>(
    CATTLE_CORRIDORS[0]
  );

  // 3D pointer-tilt motion values for the photorealistic vehicle stage
  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const glowX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glowY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, rgba(242, 169, 34, 0.18), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      id="cow-transport"
      className="relative bg-[#0D3B2E] text-[#FBF7F0] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#FBF7F0]/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy & Corridor Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 space-y-6"
        >
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2A922]">
            Cow &amp; Cattle Transport • Farm to Market
          </p>

          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight leading-[1.08]">
            Gentle cattle carrying,{' '}
            <span className="italic font-semibold">local &amp; inter-district.</span>
          </h2>

          <p className="font-body text-sm sm:text-base text-[#FBF7F0]/80 leading-relaxed">
            Whether you are selling a cow at the cattle market (Santhai) or
            relocating livestock between farms, we provide dedicated pickup
            vehicles with experienced drivers from{' '}
            <strong className="text-[#FBF7F0]">Tirupattur</strong> to{' '}
            <strong className="text-[#FBF7F0]">Salem</strong>,{' '}
            <strong className="text-[#FBF7F0]">Krishnagiri</strong>, and any
            nearby village.
          </p>

          {/* Interactive Corridor Pills */}
          <div className="space-y-2.5">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FBF7F0]/60">
              Select Route
            </p>
            <div className="flex flex-wrap gap-2">
              {CATTLE_CORRIDORS.map((corridor) => {
                const selected = activeCorridor.id === corridor.id;
                return (
                  <button
                    key={corridor.id}
                    type="button"
                    onClick={() => setActiveCorridor(corridor)}
                    className={`px-3.5 py-2 rounded-full text-xs font-body font-semibold border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#F2A922] text-[#0D3B2E] border-[#F2A922]'
                        : 'bg-[#FBF7F0]/5 text-[#FBF7F0]/85 border-[#FBF7F0]/15 hover:border-[#F2A922]/60'
                    }`}
                  >
                    {corridor.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cattle Care Points */}
          <div className="space-y-3 pt-1">
            {SAFETY_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.text}
                  className="flex items-start gap-3 text-xs sm:text-sm font-body text-[#FBF7F0]/85"
                >
                  <Icon className="w-4 h-4 text-[#F2A922] shrink-0 mt-0.5" />
                  <span>{feat.text}</span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onBookCowTransport(activeCorridor.dropLocation)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FBF7F0] text-[#0D3B2E] hover:bg-[#F2A922] font-body font-semibold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer"
            >
              Book Cow Transport ({activeCorridor.label})
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="tel:+919629701566"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#FBF7F0]/25 hover:border-[#F2A922] text-[#FBF7F0] font-body font-semibold text-xs sm:text-sm tracking-wide transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F2A922]" />
              9629701566
            </a>
          </div>

          <p className="font-body text-xs text-[#FBF7F0]/65 tracking-wide">
            splTransports.in • Direct Dispatch: +91 96297 01566
          </p>
        </motion.div>

        {/* Right: Photorealistic 3D-Tilt Vehicle Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ perspective: 1100 }}
          className="lg:col-span-7"
        >
          <motion.div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-[#FBF7F0]/15 shadow-2xl bg-[#092920] group"
          >
            {/* Photorealistic Indian Pickup Carrying Cows */}
            <img
              src="/images/spl-transports-cow-transport.jpg"
              alt="SPL Transports white Bolero pickup truck safely carrying two cows with protective green railings in Tamil Nadu"
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
            />

            {/* Subtle top/bottom gradient for legible floating badges */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061F18]/90 via-transparent to-[#061F18]/40" />

            {/* Interactive 3D Cursor Spotlight */}
            <motion.div
              aria-hidden="true"
              style={{ background: spotlight }}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {/* Top Floating 3D Badge */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D3B2E]/85 border border-[#FBF7F0]/15 backdrop-blur-md text-[11px] font-body font-semibold tracking-wider uppercase text-[#FBF7F0]">
                <span className="h-2 w-2 rounded-full bg-[#F2A922] animate-pulse" />
                Live Cattle Carrier • Move Cursor for 3D Tilt
              </span>
            </div>

            {/* Bottom Floating Corridor Info */}
            <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
              <div className="rounded-2xl bg-[#0D3B2E]/88 border border-[#FBF7F0]/15 backdrop-blur-md px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-body text-[11px] font-semibold uppercase tracking-wider text-[#F2A922]">
                    {activeCorridor.routeTitle}
                  </p>
                  <p className="font-body text-xs text-[#FBF7F0]/85 mt-0.5">
                    Safe, ventilated livestock transport for market sale &amp; farm relocation
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-body font-semibold">
                  <span className="px-2.5 py-1 rounded-lg bg-[#FBF7F0]/10 text-[#FBF7F0]">
                    {activeCorridor.distance}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#F2A922]/20 text-[#F2A922]">
                    {activeCorridor.duration}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
