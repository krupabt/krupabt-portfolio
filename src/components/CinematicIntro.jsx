import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, ChevronDown } from 'lucide-react';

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
      transition={{ duration: 0.35, ease: easeEditorial }}
      className="relative min-h-screen w-full flex flex-col justify-between bg-[#171316] text-[#F2EAE5] select-none overflow-hidden"
      role="region"
      aria-label="Welcome to Krupa B T's Portfolio"
    >
      {/* Top Minimal Editorial Bar */}
      <div className="w-full border-b border-[#513C46]/70">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#BDAFB4]">
          <span className="font-display font-semibold text-[#F2EAE5] tracking-[0.14em]">
            Krupa B T
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#BDAFB4]">
            <MapPin className="w-3.5 h-3.5 text-[#C6A18B]" />
            <span>Bengaluru, India</span>
          </span>
        </div>
      </div>

      {/* Asymmetric Two-Column Editorial Composition */}
      <div className="flex-1 flex items-center">
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-14 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          
          {/* LEFT COLUMN (7 cols): Krupa B T, Role, Location & Explore CTA */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: isReducedMotion ? 0 : 0.05, ease: easeEditorial }}
              className="inline-flex items-center gap-2.5 mb-5"
            >
              <span className="w-6 h-[1.5px] bg-[#C6A18B]" aria-hidden="true" />
              <span className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#C6A18B]">
                Portfolio
              </span>
            </motion.div>

            <motion.h1
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.1, ease: easeEditorial }}
              className="font-display text-[48px] sm:text-[68px] lg:text-[84px] font-bold tracking-[-0.03em] text-[#F2EAE5] leading-[0.98] mb-5"
            >
              Krupa B T
            </motion.h1>

            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.16, ease: easeEditorial }}
              className="space-y-1.5 mb-9"
            >
              <p className="text-lg sm:text-xl font-medium text-[#F2EAE5]">
                Information Science Engineering Student
              </p>
              <p className="text-sm sm:text-base text-[#BDAFB4]">
                Bengaluru, India
              </p>
            </motion.div>

            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.22, ease: easeEditorial }}
            >
              <button
                onClick={handleEnter}
                className="group inline-flex items-center gap-3 px-8 py-3.5 text-[15px] font-semibold text-[#171316] bg-[#C6A18B] hover:bg-[#F2EAE5] rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="Explore Portfolio"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (5 cols): Asymmetrical Offset Rectangular Portrait Frame */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end items-center">
            <div className="relative w-full max-w-[270px] sm:max-w-[330px] lg:max-w-[385px]">
              <div
                className="hidden sm:block absolute -bottom-3.5 -left-3.5 w-full h-full rounded-2xl border border-[#754C59]/70 bg-[#302027] pointer-events-none"
                aria-hidden="true"
              />
              <motion.div
                layoutId="hero-portrait-frame"
                transition={{ duration: 0.45, ease: easeEditorial }}
                className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#513C46] bg-[#3A2932] shadow-xl"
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
      </div>

      {/* Subtle Scroll / Enter Indicator (No Garden City University) */}
      <div className="w-full border-t border-[#513C46]/70">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-4 flex items-center justify-end text-[11px] uppercase tracking-[0.18em] text-[#BDAFB4]">
          <button
            type="button"
            onClick={handleEnter}
            className="inline-flex items-center gap-1.5 text-[#C6A18B] hover:text-[#F2EAE5] transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
