import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import {
  CARGO_TYPES,
  DROP_LOCATIONS,
  PICKUP_LOCATIONS,
  VEHICLE_SIZES,
} from '../data/transportData';
import { BUSINESS_CONFIG } from '../data/business';

interface BookingFooterSectionProps {
  selectedVehicle?: string;
  selectedCargoType?: string;
  selectedDrop?: string;
}

export const BookingFooterSection: React.FC<BookingFooterSectionProps> = ({
  selectedVehicle,
  selectedCargoType,
  selectedDrop,
}) => {
  const [pickup, setPickup] = useState('Tirupattur');
  const [drop, setDrop] = useState('Chennai (Koyambedu)');
  const [cargoType, setCargoType] = useState<string>(CARGO_TYPES[0]);
  const [vehicleSize, setVehicleSize] = useState<string>(VEHICLE_SIZES[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (selectedVehicle) {
      setVehicleSize(selectedVehicle);
    }
  }, [selectedVehicle]);

  useEffect(() => {
    if (selectedCargoType) {
      setCargoType(selectedCargoType);
    }
  }, [selectedCargoType]);

  useEffect(() => {
    if (selectedDrop) {
      setDrop(selectedDrop);
    }
  }, [selectedDrop]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      'Hello *SPL Transports* (Tirupattur),',
      'I would like an instant freight quote:',
      '',
      `• *Pickup:* ${pickup}`,
      `• *Drop:* ${drop}`,
      `• *Cargo:* ${cargoType}`,
      `• *Vehicle:* ${vehicleSize}`,
      notes.trim() ? `• *Notes:* ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/91${BUSINESS_CONFIG.whatsappRaw}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#FBF7F0] text-[#0D3B2E] pt-24 pb-12 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-[#0D3B2E]/12">
          {/* Left Editorial Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2A922]">
              Instant Booking &amp; Freight Quote
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-[1.06]">
              Ready to move your next{' '}
              <span className="italic font-semibold">harvest?</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-[#0D3B2E]/80 leading-relaxed max-w-md">
              Direct dispatch from our Tirupattur hub with zero middlemen.
              Share your pickup, destination, and load—get vehicle confirmation
              within minutes on WhatsApp.
            </p>

            <div className="pt-2 space-y-3 font-body text-sm">
              <div className="flex items-center gap-2.5 text-[#0D3B2E]">
                <MapPin className="w-4 h-4 text-[#F2A922] shrink-0" />
                <span>Tirupattur, Tamil Nadu • All-TN &amp; Bengaluru Routes</span>
              </div>
              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-2.5 font-semibold text-[#0D3B2E] hover:text-[#0D3B2E]/75 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F2A922] shrink-0" />
                <span>9629701566 ({BUSINESS_CONFIG.phoneDisplay} • 24/7 Dispatch)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Instant Freight Quote Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 rounded-3xl bg-[#0D3B2E]/[0.04] border border-[#0D3B2E]/12 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D3B2E]/70 mb-2">
                  Pickup Location
                </label>
                <select
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF7F0] border border-[#0D3B2E]/18 text-[#0D3B2E] font-body text-sm focus:outline-none focus:border-[#0D3B2E]"
                >
                  {PICKUP_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D3B2E]/70 mb-2">
                  Drop Destination
                </label>
                <select
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF7F0] border border-[#0D3B2E]/18 text-[#0D3B2E] font-body text-sm focus:outline-none focus:border-[#0D3B2E]"
                >
                  {DROP_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D3B2E]/70 mb-2">
                  Cargo Type
                </label>
                <select
                  value={cargoType}
                  onChange={(e) => setCargoType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF7F0] border border-[#0D3B2E]/18 text-[#0D3B2E] font-body text-sm focus:outline-none focus:border-[#0D3B2E]"
                >
                  {CARGO_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D3B2E]/70 mb-2">
                  Vehicle Size
                </label>
                <select
                  value={vehicleSize}
                  onChange={(e) => setVehicleSize(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF7F0] border border-[#0D3B2E]/18 text-[#0D3B2E] font-body text-sm focus:outline-none focus:border-[#0D3B2E]"
                >
                  {VEHICLE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D3B2E]/70 mb-2">
                Load Weight / Preferred Time (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., 60 mango crates, pickup tomorrow 4:30 AM"
                className="w-full px-4 py-3 rounded-xl bg-[#FBF7F0] border border-[#0D3B2E]/18 text-[#0D3B2E] placeholder-[#0D3B2E]/40 font-body text-sm focus:outline-none focus:border-[#0D3B2E]"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#0D3B2E] hover:bg-[#0D3B2E]/90 text-[#FBF7F0] font-body font-semibold text-sm tracking-wide transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#F2A922]" />
                Get Instant Quote on WhatsApp
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[#0D3B2E]/25 hover:border-[#0D3B2E] text-[#0D3B2E] font-body font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>
          </motion.form>
        </div>

        {/* Minimal Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-xs text-[#0D3B2E]/65">
          <p>
            © {new Date().getFullYear()} SPL Transports • splTransports.in • +91 96297 01566
          </p>
          <p>15+ Years Moving Tamil Nadu’s Harvest</p>
        </div>
      </div>
    </footer>
  );
};

