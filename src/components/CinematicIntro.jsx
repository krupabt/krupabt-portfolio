import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

const STARS = [
  { top: '12%', left: '8%', size: 12, dur: '4.8s', delay: '0s', type: 'star' },
  { top: '22%', left: '24%', size: 8, dur: '6.2s', delay: '1.1s', type: 'dot' },
  { top: '16%', left: '46%', size: 10, dur: '5.4s', delay: '0.6s', type: 'star' },
  { top: '10%', left: '72%', size: 7, dur: '5.8s', delay: '1.8s', type: 'dot' },
  { top: '18%', left: '90%', size: 13, dur: '4.5s', delay: '0.4s', type: 'star' },
  { top: '42%', left: '6%', size: 7, dur: '6.4s', delay: '2.2s', type: 'dot' },
  { top: '52%', left: '44%', size: 9, dur: '5.1s', delay: '1.4s', type: 'star' },
  { top: '38%', left: '93%', size: 8, dur: '5.9s', delay: '0.9s', type: 'dot' },
  { top: '74%', left: '12%', size: 11, dur: '5.2s', delay: '1.6s', type: 'star' },
  { top: '86%', left: '32%', size: 7, dur: '6.6s', delay: '0.5s', type: 'dot' },
  { top: '82%', left: '54%', size: 10, dur: '4.9s', delay: '2.0s', type: 'star' },
  { top: '88%', left: '78%', size: 8, dur: '5.7s', delay: '1.2s', type: 'dot' },
  { top: '68%', left: '91%', size: 12, dur: '4.6s', delay: '0.7s', type: 'star' },
  { top: '30%', left: '54%', size: 6, dur: '6.0s', delay: '2.5s', type: 'dot' },
];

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
      exit={{ opacity: 0, transition: { duration: 0.25, ease: 'easeOut' } }}
      transition={{ duration: 0.35, ease: easeEditorial }}
      className="relative min-h-screen w-full flex items-center justify-center text-[#2D1F2B] select-none overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F2C6DC 0%, #D7C5ED 48%, #B8C9F2 100%)',
      }}
      role="region"
      aria-label="Welcome to Krupa B T's Portfolio"
    >
      {/* Subtle Aurora Gradient Movement & Soft Ambient Lighting (No CSS blur filters) */}
      <div
        className={`absolute inset-0 pointer-events-none overflow-hidden z-0 ${
          isReducedMotion ? '' : 'animate-aurora-slow'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 20% 25%, rgba(242, 198, 220, 0.78) 0%, transparent 70%), radial-gradient(ellipse 60% 55% at 82% 22%, rgba(184, 201, 242, 0.75) 0%, transparent 70%), radial-gradient(ellipse 65% 55% at 52% 82%, rgba(215, 197, 237, 0.75) 0%, transparent 72%), radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.28) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Glowing Stars & Tiny Sparkling Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {STARS.map((star, idx) => (
          <div
            key={idx}
            className={`absolute ${isReducedMotion ? '' : 'animate-star-twinkle'}`}
            style={{
              top: star.top,
              left: star.left,
              '--twinkle-dur': star.dur,
              '--twinkle-delay': star.delay,
              filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.85))',
            }}
          >
            {star.type === 'star' ? (
              <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
                  fill="#FFFFFF"
                  fillOpacity="0.9"
                />
              </svg>
            ) : (
              <span
                className="block rounded-full bg-white/90"
                style={{ width: `${star.size * 0.65}px`, height: `${star.size * 0.65}px` }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Balanced 50:50 Two-Column Composition */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 lg:px-12 py-12 lg:py-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">
        
        {/* LEFT COLUMN (50%): Personalized KB Monogram, Welcome Copy & Explore CTA */}
        <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Personalized KB Monogram */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: easeEditorial }}
            className="mb-5 w-11 h-11 rounded-xl bg-[#2D1F2B] border border-white/40 flex items-center justify-center shadow-sm"
            aria-hidden="true"
          >
            <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none">
              <text
                x="18"
                y="23.5"
                textAnchor="middle"
                fill="#F2C6DC"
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
            className="text-sm sm:text-base font-medium text-[#4A3346] mb-2"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.1, ease: easeEditorial }}
            className="text-[40px] sm:text-[52px] lg:text-[60px] font-semibold tracking-[-0.02em] text-[#2D1F2B] leading-[1.08] mb-4 lg:whitespace-nowrap"
          >
            Krupa B T
          </motion.h1>

          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.15, ease: easeEditorial }}
            className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3.5 mb-8 text-[#4A3346]"
          >
            <span className="text-base sm:text-lg font-medium text-[#2D1F2B]">
              Information Science Engineering
            </span>
            <span className="hidden sm:inline text-[#4A3346]/50">·</span>
            <div className="inline-flex items-center gap-1.5 text-[15px] text-[#4A3346]">
              <MapPin className="w-4 h-4 text-[#2D1F2B] flex-shrink-0" />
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
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold text-[#FAF6F2] bg-[#2D1F2B] hover:bg-[#502731] border border-[#2D1F2B] hover:border-[#502731] rounded-xl shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D1F2B]"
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
              className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full rounded-2xl bg-white/35 border border-white/55 pointer-events-none"
              aria-hidden="true"
            />
            <motion.div
              layoutId="hero-portrait-frame"
              transition={{ duration: 0.45, ease: easeEditorial }}
              className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-white/60 shadow-md bg-white/30"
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
