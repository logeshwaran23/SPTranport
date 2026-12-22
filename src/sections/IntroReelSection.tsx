import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowDown } from 'lucide-react';

interface IntroReelSectionProps {
  onUnlock?: () => void;
}

export const IntroReelSection: React.FC<IntroReelSectionProps> = ({ onUnlock }) => {
  const [scrollUnlocked, setScrollUnlocked] = useState(false);
  const [hasVideo, setHasVideo] = useState(true);

  useEffect(() => {
    // Lock scroll during the opening camera pull-back + title rise sequence
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow || '';
      setScrollUnlocked(true);
      onUnlock?.();
    }, 2500);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [onUnlock]);

  return (
    <section
      id="intro"
      className="relative h-dvh min-h-[680px] w-full bg-[#FBF7F0] text-[#0D3B2E] overflow-hidden flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-24 pb-8 sm:pb-10"
    >
      {/* Top/Center Stage: Title + Studio Vehicle Reveal (cleanly separated, zero overlap) */}
      <div className="relative flex-1 flex flex-col items-center justify-center gap-5 sm:gap-7 max-w-7xl w-full mx-auto">
        {/* Huge Display Title */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 1.25,
            duration: 0.95,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-20 text-center select-none pointer-events-none"
        >
          <h1 className="font-display font-bold tracking-tight text-[#0D3B2E] text-[clamp(2.75rem,7.5vw,6.75rem)] leading-[0.98]">
            SPL <span className="italic font-semibold">Transports</span>
          </h1>
        </motion.div>

        {/* Studio Vehicle Visual: Extreme Close-Up -> Smooth Pull-Back -> Suspension Settle */}
        <motion.div
          initial={{ scale: 1.45, y: 16, opacity: 0.92 }}
          animate={{
            scale: [1.45, 1, 1, 1],
            y: [16, 0, 4, 0],
            opacity: 1,
          }}
          transition={{
            duration: 1.6,
            times: [0, 0.72, 0.86, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10 w-full max-w-3xl aspect-[16/9] max-h-[48dvh] rounded-3xl overflow-hidden shadow-[0_24px_60px_-18px_rgba(13,59,46,0.22)] border border-[#0D3B2E]/10 flex items-center justify-center bg-[#FBF7F0]"
        >
          {hasVideo ? (
            <video
              autoPlay
              muted
              playsInline
              poster="/images/spl-transports-pickup-vehicle.png"
              onError={() => setHasVideo(false)}
              className="w-full h-full object-cover object-center"
            >
              <source src="/videos/intro-reveal.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src="/images/spl-transports-pickup-vehicle.png"
              alt="SPL Transports white and emerald commercial truck loaded with fresh Tamil Nadu produce crates"
              className="w-full h-full object-cover object-center"
            />
          )}

          {/* Subtle Marigold Amber Fog Lamp Studio Reflection Accent */}
          <motion.div
            initial={{ opacity: 0.85, scale: 1.15 }}
            animate={{ opacity: 0.2, scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[18%] left-[24%] w-24 h-12 rounded-full bg-[#F2A922]/30 blur-2xl"
          />
        </motion.div>
      </div>

      {/* Bottom Metadata Row — Never overlaps vehicle or crates */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.9, duration: 0.65 }}
        className="relative z-30 max-w-7xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2"
      >
        {/* Bottom Left: 2-line description */}
        <p className="font-body text-sm sm:text-base text-[#0D3B2E]/85 leading-snug max-w-xs">
          15+ years moving Tamil Nadu’s harvest,
          <br />
          safely and on schedule.
        </p>

        {/* Center subtle scroll cue once unlocked */}
        <motion.a
          href="#process"
          initial={{ opacity: 0 }}
          animate={{ opacity: scrollUnlocked ? 0.75 : 0 }}
          transition={{ duration: 0.5 }}
          aria-label="Scroll to Our Process"
          className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D3B2E] hover:opacity-100 transition-opacity"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </motion.a>

        {/* Bottom Right: Location Pin, Website & Phone */}
        <div className="flex items-center gap-2 font-body text-xs sm:text-sm font-medium text-[#0D3B2E]">
          <MapPin className="w-4 h-4 text-[#F2A922] shrink-0" />
          <span>
            Tirupattur, TN • splTransports.in •{' '}
            <a href="tel:+919629701566" className="underline decoration-[#F2A922] underline-offset-4 hover:opacity-80">
              9629701566
            </a>
          </span>
        </div>
      </motion.div>
    </section>
  );
};
