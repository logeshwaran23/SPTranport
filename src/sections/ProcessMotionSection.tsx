import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const PROCESS_BEATS = [
  {
    step: '01',
    tag: 'CARGO SECURED',
    title: 'Sealed with farm-gate care.',
    description:
      'Rear cargo doors swing shut and lock with a solid metallic latch—keeping ventilated produce crates shielded from heat, dust, and highway vibration.',
  },
  {
    step: '02',
    tag: 'CORRIDOR READY',
    title: 'Pre-dawn dispatch precision.',
    description:
      'Amber indicators and LED headlamps come alive before sunrise so every Tirupattur harvest reaches Koyambedu and KR Market ahead of morning auctions.',
  },
  {
    step: '03',
    tag: 'NON-STOP TRANSIT',
    title: 'All Tamil Nadu corridors.',
    description:
      'Steady, experienced highway traction from Tirupattur across Chennai, Bengaluru, Coimbatore, Salem, and Madurai—15+ years on schedule.',
  },
];

export const ProcessMotionSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideo, setHasVideo] = useState(true);
  const [activeBeat, setActiveBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Scrub <video> playback directly with scroll progress when video is present
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (videoRef.current && videoRef.current.duration && !Number.isNaN(videoRef.current.duration)) {
      videoRef.current.currentTime = latest * videoRef.current.duration;
    }

    if (latest < 0.34) {
      setActiveBeat(0);
    } else if (latest < 0.68) {
      setActiveBeat(1);
    } else {
      setActiveBeat(2);
    }
  });

  // Scroll-driven studio tracking transforms for fallback photography
  const vehicleX = useTransform(scrollYProgress, [0, 0.5, 1], ['4%', '0%', '-4%']);
  const vehicleScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.02, 1.05]);
  const amberGlowOpacity = useTransform(scrollYProgress, [0.2, 0.45, 0.85], [0, 0.75, 0.45]);
  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative h-[260vh] bg-[#0D3B2E] text-[#FBF7F0]"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-24 pb-10">
        {/* Top Editorial Header + Active Beat (never overlaps vehicle) */}
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F2A922]">
              Our Process • {PROCESS_BEATS[activeBeat].step} / {PROCESS_BEATS[activeBeat].tag}
            </p>
            <motion.h2
              key={PROCESS_BEATS[activeBeat].step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#FBF7F0] leading-[1.08]"
            >
              {PROCESS_BEATS[activeBeat].title}
            </motion.h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-between gap-4">
            <motion.p
              key={`desc-${PROCESS_BEATS[activeBeat].step}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-body text-sm sm:text-base text-[#FBF7F0]/80 leading-relaxed"
            >
              {PROCESS_BEATS[activeBeat].description}
            </motion.p>

            {/* Minimal Beat Progress Indicator */}
            <div className="space-y-2">
              <div className="h-[2px] w-full bg-[#FBF7F0]/15 rounded-full overflow-hidden">
                <motion.div
                  style={{ width: progressBarWidth }}
                  className="h-full bg-[#F2A922]"
                />
              </div>
              <div className="flex justify-between text-[10px] font-body uppercase tracking-[0.2em] text-[#FBF7F0]/50">
                <span className={activeBeat === 0 ? 'text-[#F2A922]' : ''}>Latch</span>
                <span className={activeBeat === 1 ? 'text-[#F2A922]' : ''}>Headlamps</span>
                <span className={activeBeat === 2 ? 'text-[#F2A922]' : ''}>Transit</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center/Bottom Studio Stage: Scroll-Scrubbed Video or Seamless Studio Frame */}
        <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto mt-4">
          <motion.div
            style={{ x: vehicleX, scale: vehicleScale }}
            className="relative w-full max-w-4xl aspect-[16/9] flex items-center justify-center"
          >
            {hasVideo ? (
              <video
                ref={videoRef}
                muted
                playsInline
                preload="auto"
                poster="/images/spl-transports-farm-market-delivery.png"
                onError={() => setHasVideo(false)}
                className="w-full h-full object-contain mask-radial-seamless"
              >
                <source src="/videos/logistics-motion.mp4" type="video/mp4" />
              </video>
            ) : (
              <img
                src="/images/spl-transports-farm-market-delivery.png"
                alt="SPL Transports commercial carrier in studio transit across Tamil Nadu"
                className="w-full h-full object-contain mask-radial-seamless"
              />
            )}

            {/* Marigold Amber Indicator / Headlamp Illumination Glow */}
            <motion.div
              style={{ opacity: amberGlowOpacity }}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[26%] right-[20%] w-28 h-14 rounded-full bg-[#F2A922]/35 blur-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

