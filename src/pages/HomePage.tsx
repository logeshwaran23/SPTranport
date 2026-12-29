import React, { useEffect, useState } from 'react';
import { Navbar, type NavTheme } from '../components/Navbar';
import { IntroReelSection } from '../sections/IntroReelSection';
import { ProcessMotionSection } from '../sections/ProcessMotionSection';
import { CowTransportSection } from '../sections/CowTransportSection';
import { GoatTransportSection } from '../sections/GoatTransportSection';
import { FleetStorySection } from '../sections/FleetStorySection';
import { BookingFooterSection } from '../sections/BookingFooterSection';
import { CARGO_TYPES, VEHICLE_SIZES } from '../data/transportData';

export const HomePage: React.FC = () => {
  const [navTheme, setNavTheme] = useState<NavTheme>('on-cream');
  const [selectedVehicle, setSelectedVehicle] = useState<string | undefined>(
    undefined
  );
  const [selectedCargoType, setSelectedCargoType] = useState<string | undefined>(
    undefined
  );
  const [selectedDrop, setSelectedDrop] = useState<string | undefined>(undefined);

  // Flip navbar theme based on which background section sits under the top bar
  useEffect(() => {
    const sections: Array<{ id: string; theme: NavTheme }> = [
      { id: 'intro', theme: 'on-cream' },
      { id: 'process', theme: 'on-green' },
      { id: 'cow-transport', theme: 'on-green' },
      { id: 'goat-transport', theme: 'on-green' },
      { id: 'fleet', theme: 'on-green' },
      { id: 'contact', theme: 'on-cream' },
    ];

    const handleScroll = () => {
      const probeY = 48; // fixed navbar center height
      for (const item of sections) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          setNavTheme(item.theme);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = (
    vehiclePreset?: string,
    cargoPreset?: string,
    dropPreset?: string
  ) => {
    if (vehiclePreset) setSelectedVehicle(vehiclePreset);
    if (cargoPreset) setSelectedCargoType(cargoPreset);
    if (dropPreset) setSelectedDrop(dropPreset);

    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0] text-[#0D3B2E] font-body selection:bg-[#F2A922] selection:text-[#0D3B2E]">
      <Navbar theme={navTheme} onBookClick={() => scrollToBooking()} />

      <main>
        <IntroReelSection />
        <ProcessMotionSection />
        <CowTransportSection
          onBookCowTransport={(dropLocation) =>
            scrollToBooking(VEHICLE_SIZES[0], CARGO_TYPES[1], dropLocation)
          }
        />
        <GoatTransportSection
          onBookGoatTransport={(dropLocation) =>
            scrollToBooking(VEHICLE_SIZES[0], CARGO_TYPES[2], dropLocation)
          }
        />
        <FleetStorySection onSelectVehicle={(v) => scrollToBooking(v)} />
      </main>

      <BookingFooterSection
        selectedVehicle={selectedVehicle}
        selectedCargoType={selectedCargoType}
        selectedDrop={selectedDrop}
      />
    </div>
  );
};
