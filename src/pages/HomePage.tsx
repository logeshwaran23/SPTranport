import React, { useEffect, useState } from 'react';
import { Navbar, type NavTheme } from '../components/Navbar';
import { IntroReelSection } from '../sections/IntroReelSection';
import { ProcessMotionSection } from '../sections/ProcessMotionSection';
import { FleetStorySection } from '../sections/FleetStorySection';
import { BookingFooterSection } from '../sections/BookingFooterSection';

export const HomePage: React.FC = () => {
  const [navTheme, setNavTheme] = useState<NavTheme>('on-cream');
  const [selectedVehicle, setSelectedVehicle] = useState<string | undefined>(
    undefined
  );

  // Flip navbar theme based on which background section sits under the top bar
  useEffect(() => {
    const sections: Array<{ id: string; theme: NavTheme }> = [
      { id: 'intro', theme: 'on-cream' },
      { id: 'process', theme: 'on-green' },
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

  const scrollToBooking = (vehiclePreset?: string) => {
    if (vehiclePreset) {
      setSelectedVehicle(vehiclePreset);
    }
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0] text-[#0D3B2E] font-body selection:bg-[#F2A922] selection:text-[#0D3B2E]">
      <Navbar theme={navTheme} onBookClick={() => scrollToBooking()} />

      <main>
        <IntroReelSection />
        <ProcessMotionSection />
        <FleetStorySection onSelectVehicle={scrollToBooking} />
      </main>

      <BookingFooterSection selectedVehicle={selectedVehicle} />
    </div>
  );
};
