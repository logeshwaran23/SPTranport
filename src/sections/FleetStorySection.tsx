import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface FleetItem {
  id: string;
  capacity: string;
  title: string;
  routesTag: string;
  summary: string;
  safety: string;
  image: string;
  presetValue: string;
}

const FLEET_ITEMS: FleetItem[] = [
  {
    id: 'pickup',
    capacity: '1.5 Tons',
    title: 'Farm-Gate Pickup',
    routesTag: 'TIRUPATTUR • VANIYAMBADI • BENGALURU • SALEM',
    summary:
      'Nimble commercial pickup built for narrow farm roads, fresh vegetable crates, flowers, and dawn mandi runs.',
    safety: 'Breathable tarpaulin & shock-damped suspension',
    image: '/images/spl-transports-pickup-vehicle.png',
    presetValue: 'Mini-Truck / Pickup (1.2 – 2 Tons)',
  },
  {
    id: 'lcv',
    capacity: '5.0 Tons',
    title: 'Eicher / LCV Express',
    routesTag: 'CHENNAI (KOYAMBEDU) • COIMBATORE • MADURAI',
    summary:
      'High-volume 14ft–17ft carrier engineered for wholesale produce traders, bagged grains, and overnight express corridors.',
    safety: 'Cross-ventilated side louvers & moisture shield',
    image: '/images/spl-transports-farm-market-delivery.png',
    presetValue: 'Eicher / LCV (3.5 – 6 Tons)',
  },
  {
    id: 'heavy',
    capacity: '14 Tons',
    title: 'Heavy Agri Carrier',
    routesTag: 'ALL TAMIL NADU • INTER-STATE CORRIDORS',
    summary:
      'Long-haul 19ft–22ft multi-axle truck for rice mills, coconut merchants, agri-processors, and commercial freight.',
    safety: 'Triple-lock weather canopy & dual-driver option',
    image: '/images/spl-transports-tractor-transport.png',
    presetValue: 'Heavy Goods Carrier (9 – 16 Tons)',
  },
];

interface FleetStorySectionProps {
  onSelectVehicle: (presetVehicle: string) => void;
}

export const FleetStorySection: React.FC<FleetStorySectionProps> = ({
  onSelectVehicle,
}) => {
  return (
    <section
      id="fleet"
      className="relative bg-[#0D3B2E] text-[#FBF7F0] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#FBF7F0]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-16 sm:mb-24"
        >
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2A922] mb-3">
            The Fleet • Purpose-Built for Harvest
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight leading-[1.08]">
            Three classes. Zero compromise on freshness.
          </h2>
        </motion.div>

        {/* Editorial Fleet Rows */}
        <div className="space-y-20 sm:space-y-28">
          {FLEET_ITEMS.map((item, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Studio Vehicle Photo — Never overlapped by text */}
                <div
                  className={`lg:col-span-7 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.capacity}`}
                      className="w-full h-full object-contain mask-radial-seamless"
                    />
                  </div>
                </div>

                {/* Editorial Spec Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2A922]">
                    {item.routesTag}
                  </p>

                  <div>
                    <p className="font-display font-bold text-4xl sm:text-5xl text-[#FBF7F0] tracking-tight">
                      {item.capacity}
                    </p>
                    <h3 className="font-display italic font-semibold text-2xl sm:text-3xl text-[#FBF7F0]/90 mt-1">
                      {item.title}
                    </h3>
                  </div>

                  <p className="font-body text-sm sm:text-base text-[#FBF7F0]/80 leading-relaxed">
                    {item.summary}
                  </p>

                  <p className="font-body text-xs uppercase tracking-[0.16em] text-[#FBF7F0]/65 pt-1 border-t border-[#FBF7F0]/12">
                    Protection: {item.safety}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(item.presetValue)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBF7F0] text-[#0D3B2E] hover:bg-[#F2A922] font-body font-semibold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer"
                    >
                      Book {item.title}
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

