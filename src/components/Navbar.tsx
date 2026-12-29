import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export type NavTheme = 'on-cream' | 'on-green';

interface NavbarProps {
  theme: NavTheme;
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onBookClick }) => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > 100 && latest > previous) {
      setHidden(true);
    } else if (latest < previous || latest <= 80) {
      setHidden(false);
    }
  });

  const isOnCream = theme === 'on-cream';

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: '-110%', opacity: 0 },
      }}
      animate={hidden ? 'hidden' : 'visible'}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-40 px-5 sm:px-8 lg:px-12 py-4 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className={`max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-7 py-3 rounded-full backdrop-blur-md transition-colors duration-300 pointer-events-auto border ${
          isOnCream
            ? 'bg-[#FBF7F0]/80 border-[#0D3B2E]/12 text-[#0D3B2E]'
            : 'bg-[#0D3B2E]/80 border-[#FBF7F0]/15 text-[#FBF7F0]'
        }`}
      >
        {/* Left: Symbol-Only Geometric Commercial Truck Cab + Leaf Emblem */}
        <a
          href="#intro"
          aria-label="SPL Transports Home"
          className="flex items-center justify-center group focus:outline-none"
        >
          <svg
            width="36"
            height="28"
            viewBox="0 0 36 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:scale-105"
          >
            {/* Geometric Truck Cab Silhouette */}
            <path
              d="M3 7.5C3 5.84315 4.34315 4.5 6 4.5H20.5C22.4 4.5 24.1 5.5 25.1 7.1L28.5 12.5H31C32.6569 12.5 34 13.8431 34 15.5V20.5C34 21.6046 33.1046 22.5 32 22.5H29.5"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 7.5V20.5C3 21.6046 3.89543 22.5 5 22.5H7.5"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Wheels */}
            <circle
              cx="11"
              cy="22.5"
              r="3"
              stroke="currentColor"
              strokeWidth="2.1"
            />
            <circle
              cx="26"
              cy="22.5"
              r="3"
              stroke="currentColor"
              strokeWidth="2.1"
            />
            <path
              d="M14.5 22.5H22.5"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Leaf Emblem inside Cab */}
            <path
              d="M10.5 15.5C10.5 11.8 13.6 9.2 17.5 9.2C17.5 13.1 14.9 15.8 10.5 15.5Z"
              fill="#F2A922"
            />
          </svg>
        </a>

        {/* Center: Links */}
        <div className="hidden sm:flex items-center gap-6 lg:gap-9 text-xs sm:text-sm font-medium tracking-wide">
          <a
            href="#process"
            className="hover:opacity-70 transition-opacity"
          >
            Our process
          </a>
          <a
            href="#cow-transport"
            className="inline-flex items-center gap-1.5 hover:opacity-70 transition-opacity"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2A922]" />
            Cow transport
          </a>
          <a
            href="#goat-transport"
            className="inline-flex items-center gap-1.5 hover:opacity-70 transition-opacity"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2A922]" />
            Goat transport
          </a>
          <a
            href="#fleet"
            className="hover:opacity-70 transition-opacity"
          >
            Fleet
          </a>
          <a
            href="#contact"
            className="hover:opacity-70 transition-opacity"
          >
            Contact
          </a>
        </div>

        {/* Right: Book vehicle pill */}
        <button
          type="button"
          onClick={onBookClick}
          className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
            isOnCream
              ? 'bg-[#0D3B2E] text-[#FBF7F0] hover:bg-[#0D3B2E]/90'
              : 'bg-[#FBF7F0] text-[#0D3B2E] hover:bg-[#F2A922] hover:text-[#0D3B2E]'
          }`}
        >
          Book vehicle
        </button>
      </nav>
    </motion.header>
  );
};
