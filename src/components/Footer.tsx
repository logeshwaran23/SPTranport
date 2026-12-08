import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/business';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const whatsappUrl = `https://wa.me/91${BUSINESS_CONFIG.whatsappRaw}?text=${encodeURIComponent(
    'Hello SPL Transports, I would like to inquire about a transport booking.'
  )}`;

  return (
    <footer className="border-t border-white/10 bg-[#040807] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/spl-transports-logo-3d.png"
                alt="SPL Transports"
                className="h-9 w-9 object-contain"
              />
              <div>
                <p className="font-bold text-white tracking-tight">
                  SPL <span className="text-emerald-400">TRANSPORTS</span>
                </p>
                <p className="text-xs text-slate-400">spltransports.in</p>
              </div>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-slate-400 max-w-xs leading-relaxed">
              15+ years of trusted agricultural goods &amp; fresh produce
              logistics from Tirupattur to all Tamil Nadu &amp; Bengaluru
              markets.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white mb-2">Quick Navigation</p>
            <div className="flex flex-col gap-1.5 text-slate-400">
              <a href="#fleet" className="hover:text-emerald-400 transition-colors">
                Fleet &amp; Vehicles
              </a>
              <a href="#routes" className="hover:text-emerald-400 transition-colors">
                Tamil Nadu Corridors
              </a>
              <a href="#why-spl" className="hover:text-emerald-400 transition-colors">
                Why SPL Transports
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-left text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
              >
                Quick-Quote Booking Drawer
              </button>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-semibold text-white">Tirupattur Dispatch Desk</p>
            <p className="flex items-center gap-2 text-slate-400 text-xs sm:text-sm">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              {BUSINESS_CONFIG.locationFull}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                {BUSINESS_CONFIG.phoneDisplay}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/25 text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Dispatch
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SPL Transports, Tirupattur. All rights reserved.</p>
          <p>Fresh Produce &amp; Agricultural Goods Logistics</p>
        </div>
      </div>
    </footer>
  );
};

