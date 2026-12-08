import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Package,
  Truck,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  CARGO_TYPES,
  DROP_LOCATIONS,
  PICKUP_LOCATIONS,
  VEHICLE_SIZES,
} from '../data/transportData';
import { BUSINESS_CONFIG } from '../data/business';

interface QuickQuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialVehicle?: string;
  initialDrop?: string;
}

export const QuickQuoteDrawer: React.FC<QuickQuoteDrawerProps> = ({
  isOpen,
  onClose,
  initialVehicle,
  initialDrop,
}) => {
  const [pickup, setPickup] = useState('Tirupattur');
  const [drop, setDrop] = useState('Chennai (Koyambedu)');
  const [cargoType, setCargoType] = useState<string>(CARGO_TYPES[0]);
  const [vehicleSize, setVehicleSize] = useState<string>(VEHICLE_SIZES[0]);
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialVehicle) setVehicleSize(initialVehicle);
  }, [initialVehicle]);

  useEffect(() => {
    if (initialDrop) setDrop(initialDrop);
  }, [initialDrop]);

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const formattedMessage = [
    'Hello *SPL Transports* (Tirupattur),',
    'I need a quick transport quote:',
    '',
    `• *Pickup:* ${pickup}`,
    `• *Drop:* ${drop}`,
    `• *Cargo Type:* ${cargoType}`,
    `• *Vehicle Size:* ${vehicleSize}`,
    customerName.trim() ? `• *Name:* ${customerName.trim()}` : null,
    notes.trim() ? `• *Notes:* ${notes.trim()}` : null,
    '',
    'Please share availability and fare estimate.',
  ]
    .filter(Boolean)
    .join('\n');

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/91${BUSINESS_CONFIG.whatsappRaw}?text=${encodeURIComponent(
      formattedMessage
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            aria-label="Quick-Quote Booking Drawer"
            className="relative z-10 w-full max-w-lg h-full bg-[#08100E] border-l border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  Instant WhatsApp Dispatch
                </div>
                <h2 className="text-xl font-bold text-white mt-0.5">
                  Quick-Quote &amp; Vehicle Booking
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <form
              onSubmit={handleWhatsAppSubmit}
              className="flex-1 overflow-y-auto px-6 py-6 space-y-5"
            >
              {/* Pickup Location */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  Pickup Location
                </label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  required
                  placeholder="e.g., Tirupattur"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PICKUP_LOCATIONS.slice(0, 5).map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setPickup(loc)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                        pickup === loc
                          ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Drop Location */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  Drop Location
                </label>
                <input
                  type="text"
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  required
                  placeholder="e.g., Chennai (Koyambedu)"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {DROP_LOCATIONS.slice(0, 6).map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setDrop(loc)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                        drop === loc
                          ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      {loc.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cargo Type */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  <Package className="w-3.5 h-3.5 text-emerald-400" />
                  Cargo Type
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {CARGO_TYPES.map((type) => {
                    const active = cargoType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setCargoType(type)}
                        className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-500/15 border-emerald-400/50 text-white'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Vehicle Size */}
              <div>
                <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  <Truck className="w-3.5 h-3.5 text-amber-400" />
                  Vehicle Size
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {VEHICLE_SIZES.map((size) => {
                    const active = vehicleSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setVehicleSize(size)}
                        className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-amber-500/15 border-amber-400/50 text-white'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Name & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Farmer / Trader name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Load / Time Notes
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., 50 crates, 5 AM"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              {/* Submit Actions */}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-sm sm:text-base shadow-[0_0_30px_-6px_rgba(16,185,129,0.65)] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  Send Inquiry on WhatsApp (+91 96297 01566)
                </button>

                <a
                  href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  Or Call Dispatch Directly: {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

