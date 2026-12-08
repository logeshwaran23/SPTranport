import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CheckCircle2, MapPin, Package, ArrowUpRight } from 'lucide-react';
import { FLEET_VEHICLES, type FleetVehicle } from '../data/transportData';

interface TiltFleetCardProps {
  vehicle: FleetVehicle;
  index: number;
  onSelectVehicle: (vehicleLabel: string) => void;
}

const TiltFleetCard: React.FC<TiltFleetCardProps> = ({
  vehicle,
  index,
  onSelectVehicle,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 22 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-7, 7]);

  const glowX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glowY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${glowX} ${glowY}, ${
    vehicle.accent === 'emerald'
      ? 'rgba(16, 185, 129, 0.16)'
      : 'rgba(245, 158, 11, 0.16)'
  }, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const bookingPreset =
    vehicle.id === 'mini-truck'
      ? 'Mini-Truck / Pickup (1.2 – 2 Tons)'
      : vehicle.id === 'eicher-lcv'
      ? 'Eicher / LCV (3.5 – 6 Tons)'
      : 'Heavy Goods Carrier (9 – 16 Tons)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full flex flex-col rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md p-6 sm:p-7 overflow-hidden group hover:border-white/25 transition-colors"
      >
        {/* Dynamic Cursor Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Top Badge & Image */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide border ${
              vehicle.accent === 'emerald'
                ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300'
                : 'bg-amber-500/15 border-amber-400/30 text-amber-300'
            }`}
          >
            {vehicle.badge}
          </span>
          <span className="text-xs font-mono text-slate-400">
            {vehicle.dimensions}
          </span>
        </div>

        {vehicle.image && (
          <div className="relative z-10 h-40 w-full rounded-2xl overflow-hidden bg-[#060B0A]/60 border border-white/10 mb-5">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060B0A] via-transparent to-transparent opacity-70" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">
                {vehicle.category}
              </span>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-lg ${
                  vehicle.accent === 'emerald'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-amber-400 text-slate-950'
                }`}
              >
                {vehicle.payload}
              </span>
            </div>
          </div>
        )}

        {/* Vehicle Title & Ideal For */}
        <div className="relative z-10 mb-4">
          <h3 className="text-xl font-bold text-white">{vehicle.name}</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 flex items-start gap-2">
            <Package className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{vehicle.idealFor}</span>
          </p>
        </div>

        {/* Produce Safety Features */}
        <div className="relative z-10 space-y-2.5 mb-6 flex-grow">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Produce Safety &amp; Handling
          </p>
          {vehicle.produceSafety.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  vehicle.accent === 'emerald'
                    ? 'text-emerald-400'
                    : 'text-amber-400'
                }`}
              />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Route Availability & CTA */}
        <div className="relative z-10 pt-4 border-t border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{vehicle.routeAvailability}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectVehicle(bookingPreset)}
            className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all cursor-pointer ${
              vehicle.accent === 'emerald'
                ? 'bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-400/30'
                : 'bg-amber-500/15 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-400/30'
            }`}
          >
            Book {vehicle.category.split('&')[0].trim()}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

interface FleetSectionProps {
  onSelectVehicle: (vehicleLabel: string) => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({ onSelectVehicle }) => {
  return (
    <section id="fleet" className="relative py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
            Versatile Agricultural &amp; Commercial Fleet
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Right-Sized Vehicles for Every Harvest &amp; Load
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            From nimble farm-gate pickups to 16-ton highway carriers—every
            vehicle is maintained for zero-breakdown reliability and fresh
            produce protection.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FLEET_VEHICLES.map((vehicle, index) => (
            <TiltFleetCard
              key={vehicle.id}
              vehicle={vehicle}
              index={index}
              onSelectVehicle={onSelectVehicle}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

