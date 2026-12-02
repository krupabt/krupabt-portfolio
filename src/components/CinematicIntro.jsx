import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Sun, Moon, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function CinematicIntro({ onStartEnter }) {
  const { toggleTheme, isDark } = useTheme();
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);
    return () => motionQuery.removeEventListener('change', handleMotionChange);
  }, []);

  // Subtle interactive depth based on cursor movement (desktop only)
  useEffect(() => {
    if (isReducedMotion) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;
    if (isTouch) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX / innerWidth) * 2 - 1;
      targetY = (e.clientY / innerHeight) * 2 - 1;
    };

    const animateParallax = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      setMousePos({
        x: Math.round(currentX * 1000) / 1000,
        y: Math.round(currentY * 1000) / 1000,
      });

      rafId = requestAnimationFrame(animateParallax);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion]);

  const handleEnter = (e) => {
    if (e) e.preventDefault();
    if (onStartEnter) {
      onStartEnter('home');
    }
  };

  // Keyboard accessibility (Enter or Space)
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

  const bgOffsetX = isReducedMotion ? 0 : mousePos.x * -14;
  const bgOffsetY = isReducedMotion ? 0 : mousePos.y * -14;
  const frameBackOffsetX = isReducedMotion ? 0 : mousePos.x * -8;
  const frameBackOffsetY = isReducedMotion ? 0 : mousePos.y * -8;
  const portraitOffsetX = isReducedMotion ? 0 : mousePos.x * 10;
  const portraitOffsetY = isReducedMotion ? 0 : mousePos.y * 10;

  const easeEditorial = [0.22, 1, 0.36, 1];

  return (
    <motion.section
      id="welcome"
      ref={containerRef}
      initial={isReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: easeEditorial } }}
      transition={{ duration: 0.55, ease: easeEditorial }}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#FFF2E7] dark:bg-[#30202E] text-[#30202E] dark:text-[#FFF2E7] select-none overflow-hidden transition-colors duration-500"
      role="region"
      aria-label="Welcome to Krupa B T's Portfolio"
    >
      {/* Theme Toggle */}
      <div className="absolute top-5 right-5 sm:top-8 sm:right-10 z-30">
        <button
          onClick={toggleTheme}
          data-magnetic="true"
          className="p-2.5 text-[#754957] hover:text-[#30202E] dark:text-[#D9BBA9] dark:hover:text-[#FFF2E7] bg-[#FFF2E7]/85 dark:bg-[#30202E]/85 backdrop-blur-md border border-[#D9BBA9]/60 dark:border-[#754957]/50 hover:border-[#754957] dark:hover:border-[#D9BBA9] rounded-xl cursor-pointer flex items-center justify-center shadow-xs transition-all duration-250 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#754957] dark:focus-visible:ring-[#D9BBA9]"
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-[#D9BBA9] transition-transform duration-250 hover:rotate-45" />
          ) : (
            <Moon className="w-4 h-4 text-[#754957] transition-transform duration-250 hover:-rotate-12" />
          )}
        </button>
      </div>

      {/* Step 1: Rosewood & Champagne Mixed-Shade Atmospheric Background (No circles or dots) */}
      <motion.div
        initial={isReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: easeEditorial }}
        className="absolute inset-0 pointer-events-none overflow-hidden z-0"
        style={{
          transform: `translate3d(${bgOffsetX}px, ${bgOffsetY}px, 0)`,
          transition: 'transform 300ms ease-out',
        }}
        aria-hidden="true"
      >
        {/* Soft blended Rosewood & Champagne atmospheric washes */}
        <div
          className="absolute inset-0 dark:opacity-100 opacity-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse 75% 65% at 72% 45%, rgba(117, 73, 87, 0.38) 0%, rgba(48, 32, 46, 0.96) 65%), linear-gradient(135deg, #30202E 0%, #3E2939 50%, #30202E 100%)',
          }}
        />
        <div
          className="absolute inset-0 dark:opacity-0 opacity-100 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse 75% 65% at 72% 45%, rgba(217, 187, 169, 0.42) 0%, rgba(255, 242, 231, 0.95) 68%), linear-gradient(135deg, #FFF2E7 0%, #F7E8DC 55%, #FFF2E7 100%)',
          }}
        />
        {/* Subtle Muted Rose & Champagne tonal accent near portrait */}
        <div
          className="absolute -bottom-24 right-[8%] w-[520px] h-[520px] rounded-full blur-[140px] opacity-30 dark:opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(185, 138, 147, 0.45) 0%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Main Split-Screen Editorial Composition (~55% Content / ~45% Photography) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-14 py-14 lg:py-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12">
        
        {/* LEFT COLUMN (~55%): Editorial Typography & Explore CTA */}
        <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left">
          
          {/* 1. Small, elegant welcome text */}
          <motion.p
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: isReducedMotion ? 0 : 0.2, ease: easeEditorial }}
            className="text-sm sm:text-base font-normal text-[#754957] dark:text-[#D9BBA9] tracking-normal mb-3 sm:mb-4"
          >
            Welcome to my portfolio
          </motion.p>

          {/* 2. Step 3: Name reveal (72-88px on desktop, single line where width allows) */}
          <div className="overflow-hidden pb-2 mb-4 sm:mb-5">
            <motion.h1
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: isReducedMotion ? 0 : 0.28, ease: easeEditorial }}
              className="text-[44px] min-[400px]:text-[52px] sm:text-[64px] md:text-[72px] lg:text-[78px] xl:text-[86px] font-semibold tracking-[-0.02em] text-[#30202E] dark:text-[#FFF2E7] leading-[1.06] lg:whitespace-nowrap"
            >
              Krupa B T
            </motion.h1>
          </div>

          {/* 3. Step 4: Academic identity & location fade into position */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.42, ease: easeEditorial }}
            className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 mb-8 sm:mb-10 text-[#754957] dark:text-[#D9BBA9]"
          >
            <span className="text-base sm:text-lg font-medium text-[#30202E] dark:text-[#FFF2E7]">
              Information Science Engineering
            </span>

            <span className="hidden sm:inline text-[#B98A93] dark:text-[#754957]">·</span>

            <div className="inline-flex items-center gap-1.5 text-[15px] sm:text-base text-[#754957] dark:text-[#D9BBA9]">
              <MapPin className="w-4 h-4 text-[#754957] dark:text-[#D9BBA9] flex-shrink-0" />
              <span>Bengaluru, India</span>
            </div>
          </motion.div>

          {/* 4. Step 5: Explore Portfolio CTA with refined animated arrow */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.54, ease: easeEditorial }}
          >
            <button
              onClick={handleEnter}
              data-magnetic="true"
              className="btn-hover-effect group inline-flex items-center gap-3 px-8 py-3.5 text-base font-medium text-[#FFF2E7] dark:text-[#30202E] rounded-xl bg-[#30202E] dark:bg-[#D9BBA9] hover:bg-[#754957] dark:hover:bg-[#FFF2E7] border border-[#30202E] dark:border-[#D9BBA9] hover:border-[#754957] dark:hover:border-[#FFF2E7] shadow-[0_10px_30px_-8px_rgba(48,32,46,0.28)] dark:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-all duration-250 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#754957] dark:focus-visible:ring-[#D9BBA9]"
              aria-label="Explore Portfolio"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-250 ease-out group-hover:translate-x-1.5" />
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN (~45%): Major Editorial Portrait Showcase with Layered Framing */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-end items-center relative">
          <div
            className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[430px] xl:max-w-[460px]"
            style={{
              transform: `translate3d(${portraitOffsetX}px, ${portraitOffsetY}px, 0)`,
              transition: 'transform 300ms ease-out',
            }}
          >
            {/* Layered Photographic Backing Frame 1 (Champagne / Muted Rose architectural offset) */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: isReducedMotion ? 0 : 0.15, ease: easeEditorial }}
              className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 w-full h-full rounded-[26px] border border-[#B98A93]/45 dark:border-[#B98A93]/30 bg-[#D9BBA9]/20 dark:bg-[#754957]/20 pointer-events-none"
              style={{
                transform: `translate3d(${frameBackOffsetX}px, ${frameBackOffsetY}px, 0)`,
                transition: 'transform 300ms ease-out',
              }}
              aria-hidden="true"
            />

            {/* Layered Photographic Backing Frame 2 (Subtle bottom-left Champagne rim) */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: isReducedMotion ? 0 : 0.22, ease: easeEditorial }}
              className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-full h-full rounded-[26px] border border-[#754957]/25 dark:border-[#D9BBA9]/25 pointer-events-none"
              aria-hidden="true"
            />

            {/* Shared-Element Transition Container (morphs smoothly into Homepage hero portrait) */}
            <motion.div
              layoutId="hero-portrait-frame"
              transition={{ duration: 0.75, ease: easeEditorial }}
              className="relative aspect-[4/5] w-full rounded-[24px] overflow-hidden border border-[#D9BBA9]/70 dark:border-[#B98A93]/35 shadow-[0_24px_60px_-14px_rgba(48,32,46,0.28)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.55)] bg-[#30202E]"
            >
              {/* Step 2: Elegant Image-Mask Reveal Animation */}
              <motion.div
                initial={
                  isReducedMotion
                    ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                    : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                transition={{ duration: 0.9, delay: isReducedMotion ? 0 : 0.12, ease: easeEditorial }}
                className="w-full h-full group"
              >
                <img
                  src="/profile.jpeg"
                  alt="Krupa B T - Portrait"
                  className="w-full h-full object-cover object-top select-none transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                {/* Subtle tonal edge integration preserving natural greenery */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#30202E]/20 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </motion.div>
          </div>
        </div>

      </div>
    </motion.section>
  );
}
