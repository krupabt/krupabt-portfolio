import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

export default function CinematicIntro({ onStartEnter }) {
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);
    return () => motionQuery.removeEventListener('change', handleMotionChange);
  }, []);

  const handleEnter = (e) => {
    if (e) e.preventDefault();
    if (onStartEnter) {
      onStartEnter('home');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const activeTag = document.activeElement?.tagName?.toLowerCase();
        if (activeTag === 'button' || activeTag === 'a') return;
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const easeEditorial = [0.22, 1, 0.36, 1];

  return (
    <motion.section
      id="welcome"
      initial={isReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={isReducedMotion ? { opacity: 0, transition: { duration: 0.1 } } : { opacity: 0, y: -18, transition: { duration: 0.3, ease: easeEditorial } }}
      transition={{ duration: 0.3, ease: easeEditorial }}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#18181B] text-[#F1EEEB] select-none overflow-hidden"
      role="region"
      aria-label="Welcome to Krupa B T's Portfolio"
    >
      {/* Balanced 50:50 Two-Column Composition */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 lg:px-12 py-12 lg:py-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">
        
        {/* LEFT COLUMN (50%): Personalized KB Monogram, Welcome Copy & Explore CTA */}
        <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Personalized KB Monogram */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: easeEditorial }}
            className="mb-5 w-11 h-11 rounded-xl bg-[#242428] border border-[#34343A] flex items-center justify-center shadow-xs"
            aria-hidden="true"
          >
            <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none">
              <text
                x="18"
                y="23.5"
                textAnchor="middle"
                fill="#D9BD96"
                fontSize="15.5"
                fontWeight="600"
                letterSpacing="-0.5"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                KB
              </text>
            </svg>
          </motion.div>

          <motion.p
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: isReducedMotion ? 0 : 0.06, ease: easeEditorial }}
            className="text-sm sm:text-base font-medium text-[#C68B96] mb-2"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.1, ease: easeEditorial }}
            className="text-[40px] sm:text-[52px] lg:text-[60px] font-semibold tracking-[-0.02em] text-[#F1EEEB] leading-[1.08] mb-4 lg:whitespace-nowrap"
          >
            Krupa B T
          </motion.h1>

          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.15, ease: easeEditorial }}
            className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3.5 mb-8 text-[#BDB8BC]"
          >
            <span className="text-base sm:text-lg font-medium text-[#F1EEEB]">
              Information Science Engineering
            </span>
            <span className="hidden sm:inline text-[#C68B96]/60">·</span>
            <div className="inline-flex items-center gap-1.5 text-[15px] text-[#BDB8BC]">
              <MapPin className="w-4 h-4 text-[#D9BD96] flex-shrink-0" />
              <span>Bengaluru, India</span>
            </div>
          </motion.div>

          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.2, ease: easeEditorial }}
          >
            <button
              onClick={handleEnter}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-[15px] font-medium text-[#18181B] bg-[#C68B96] hover:bg-[#D9BD96] border border-[#C68B96] hover:border-[#D9BD96] rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
              aria-label="Explore Portfolio"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN (50%): Clean Framed Portrait */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end items-center">
          <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]">
            <div
              className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full rounded-2xl bg-[#242428] border border-[#34343A] pointer-events-none"
              aria-hidden="true"
            />
            <motion.div
              layoutId="hero-portrait-frame"
              transition={{ duration: 0.45, ease: easeEditorial }}
              className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#34343A] bg-[#242428]"
            >
              <img
                src="/profile.jpeg"
                alt="Krupa B T - Portrait"
                decoding="async"
                className="w-full h-full object-cover object-top select-none"
              />
            </motion.div>
          </div>
        </div>

      </div>
    </motion.section>
  );
}
