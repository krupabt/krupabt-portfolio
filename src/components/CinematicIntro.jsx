import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CinematicIntro({ onStartEnter }) {
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [lightPos, setLightPos] = useState({ x: 55, y: 40 });
  const hasTriggeredEnter = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);
    return () => motionQuery.removeEventListener('change', handleMotionChange);
  }, []);

  const handleEnter = useCallback(
    (e) => {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      if (hasTriggeredEnter.current) return;
      hasTriggeredEnter.current = true;
      setIsTransitioningOut(true);
      if (onStartEnter) {
        onStartEnter('home');
      }
    },
    [onStartEnter]
  );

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
  }, [handleEnter]);

  const handleHeroMouseMove = (e) => {
    if (isReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const yPct = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setLightPos({ x: xPct, y: yPct });
  };

  const handlePortraitMouseMove = (e) => {
    if (isReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-relY * 6).toFixed(2)),
      y: Number((relX * 6).toFixed(2)),
    });
  };

  const handlePortraitMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const easeEditorial = [0.22, 1, 0.36, 1];

  return (
    <motion.section
      id="welcome"
      onMouseMove={handleHeroMouseMove}
      initial={isReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={isTransitioningOut ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
      exit={
        isReducedMotion
          ? { opacity: 0, transition: { duration: 0.1 } }
          : { opacity: 0, y: -24, transition: { duration: 0.35, ease: easeEditorial } }
      }
      transition={{ duration: 0.4, ease: easeEditorial }}
      className="relative min-h-screen w-full flex flex-col justify-between bg-[#1D1018] text-[#F2EAE5] select-none overflow-hidden"
      role="region"
      aria-label="Welcome to Krupa B T's Portfolio"
    >
      {/* Burgundy Silk Atmosphere Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Deep Plum, Wine & Burgundy Base Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #171316 0%, #241B20 34%, #392932 68%, #171316 100%)',
          }}
        />

        {/* Slow Flowing Burgundy & Muted Wine Silk Gradient Layers */}
        <motion.div
          animate={
            isReducedMotion
              ? undefined
              : {
                  x: ['-2%', '2%', '-2%'],
                  y: ['-1.5%', '1.5%', '-1.5%'],
                  scale: [1, 1.04, 1],
                }
          }
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-[12%]"
          style={{
            background:
              'radial-gradient(64% 54% at 78% 26%, rgba(117, 76, 89, 0.44) 0%, rgba(57, 41, 50, 0.46) 44%, rgba(23, 19, 22, 0) 78%), radial-gradient(58% 48% at 18% 82%, rgba(152, 107, 121, 0.24) 0%, rgba(48, 35, 42, 0.38) 50%, rgba(23, 19, 22, 0) 80%)',
          }}
        />

        <motion.div
          animate={
            isReducedMotion
              ? undefined
              : {
                  x: ['2%', '-2%', '2%'],
                  y: ['1.5%', '-1.5%', '1.5%'],
                }
          }
          transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-[10%]"
          style={{
            background:
              'linear-gradient(126deg, rgba(23, 19, 22, 0.88) 8%, rgba(48, 35, 42, 0.62) 38%, rgba(117, 76, 89, 0.26) 62%, rgba(23, 19, 22, 0.92) 92%)',
          }}
        />

        {/* Smooth Silk-Like Curves & Flowing Abstract Drapery */}
        <motion.svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          animate={
            isReducedMotion
              ? undefined
              : {
                  y: [0, -14, 0],
                  scale: [1.02, 1.05, 1.02],
                }
          }
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full opacity-90"
        >
          <defs>
            <linearGradient id="silkFoldPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#241B20" stopOpacity="0" />
              <stop offset="42%" stopColor="#754C59" stopOpacity="0.24" />
              <stop offset="68%" stopColor="#C6A18B" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#171316" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkFoldSecondary" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#171316" stopOpacity="0" />
              <stop offset="45%" stopColor="#513C46" stopOpacity="0.28" />
              <stop offset="72%" stopColor="#986B79" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#171316" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="roseGoldCrest" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#C6A18B" stopOpacity="0" />
              <stop offset="35%" stopColor="#C6A18B" stopOpacity="0.2" />
              <stop offset="65%" stopColor="#F2EAE5" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#C6A18B" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M-120,680 C220,520 520,760 880,540 C1160,368 1340,420 1560,260 L1560,960 L-120,960 Z"
            fill="url(#silkFoldPrimary)"
          />
          <path
            d="M-140,290 C240,440 540,180 920,340 C1200,458 1360,280 1580,190 L1580,0 L-140,0 Z"
            fill="url(#silkFoldSecondary)"
          />
          <path
            d="M-80,620 C260,460 560,700 910,490 C1180,328 1360,380 1540,220"
            fill="none"
            stroke="url(#roseGoldCrest)"
            strokeWidth="1.5"
          />
          <path
            d="M-60,330 C280,470 590,220 960,370 C1210,470 1380,310 1540,240"
            fill="none"
            stroke="url(#roseGoldCrest)"
            strokeWidth="1"
            opacity="0.7"
          />
        </motion.svg>

        {/* Subtle Cursor-Responsive Rose Gold & Muted Wine Highlight */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: `radial-gradient(620px circle at ${lightPos.x}% ${lightPos.y}%, rgba(198, 161, 139, 0.12), rgba(117, 76, 89, 0.16) 40%, transparent 72%)`,
          }}
        />

        {/* Refined Editorial Grain Texture */}
        <div
          className="absolute inset-0 opacity-[0.045] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'repeat',
            backgroundSize: '180px 180px',
          }}
        />

        {/* Soft Corner Vignette for Contrast & Readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 85% at 50% 50%, transparent 45%, rgba(23, 19, 22, 0.6) 100%)',
          }}
        />
      </div>

      {/* Top Editorial Bar */}
      <header className="relative z-10 w-full border-b border-[#513C46]/70">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#BDAFB4]">
          <span className="font-display font-semibold text-[#F2EAE5] tracking-[0.16em]">
            Krupa B T
          </span>
        </div>
      </header>

      {/* Main Asymmetric Editorial Composition */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-14 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          
          {/* LEFT COLUMN (7 cols): Editorial Mask-Reveal Name, Identity & Distinctive CTA */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.05, ease: easeEditorial }}
              className="inline-flex items-center gap-3 mb-7"
            >
              <span className="w-8 h-[1.5px] bg-[#C6A18B]" aria-hidden="true" />
              <span className="text-xs font-mono uppercase tracking-[0.24em] text-[#C6A18B]">
                Portfolio
              </span>
            </motion.div>

            {/* Oversized Space Grotesk Masked Text Reveal */}
            <h1 className="font-display text-[56px] sm:text-[84px] lg:text-[102px] xl:text-[118px] font-bold tracking-[-0.04em] leading-[0.92] mb-7">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={isReducedMotion ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.1, ease: easeEditorial }}
                  className="block text-[#F2EAE5]"
                >
                  Krupa
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={isReducedMotion ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.2, ease: easeEditorial }}
                  className="block text-[#C6A18B]"
                >
                  B T
                </motion.span>
              </span>
            </h1>

            {/* Academic Identity */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.32, ease: easeEditorial }}
              className="text-base sm:text-lg font-medium text-[#F2EAE5] mb-10 pl-4 border-l-2 border-[#754C59]"
            >
              <span>Information Science Engineering Student</span>
            </motion.div>

            {/* Unique Visual Treatment for Explore Portfolio CTA */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.4, ease: easeEditorial }}
            >
              <button
                onClick={handleEnter}
                className="group relative overflow-hidden inline-flex items-center gap-4 pl-8 pr-3 py-3 text-[15px] font-semibold text-[#F2EAE5] bg-[#302027] border border-[#754C59] hover:border-[#C6A18B] rounded-full transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] shadow-xl shadow-black/30 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="Explore Portfolio"
              >
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-[#754C59]/40 via-[#754C59]/20 to-transparent transition-transform duration-500 ease-out"
                  aria-hidden="true"
                />
                <span className="relative z-10 tracking-wide">Explore Portfolio</span>
                <span className="relative z-10 w-10 h-10 rounded-full bg-[#C6A18B] group-hover:bg-[#F2EAE5] text-[#171316] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
                </span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (5 cols): Layered Architectural Portrait Frame */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end items-center">
            <div
              className="relative w-full max-w-[270px] sm:max-w-[340px] lg:max-w-[395px]"
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
            >
              {/* Deep Outer Offset Hairline Plane */}
              <div
                className="hidden sm:block absolute -bottom-5 -left-5 w-full h-full rounded-2xl border border-[#513C46]/70 pointer-events-none transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${-tilt.y * 1.1}px, ${tilt.x * 1.1}px, 0)`,
                }}
                aria-hidden="true"
              />
              {/* Mid-Layer Burgundy & Muted Wine Frame */}
              <div
                className="hidden sm:block absolute -bottom-2.5 -left-2.5 w-full h-full rounded-2xl border border-[#754C59]/80 bg-[#302027] pointer-events-none transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${-tilt.y * 0.55}px, ${tilt.x * 0.55}px, 0)`,
                }}
                aria-hidden="true"
              />
              {/* Top-Right Rose Gold Corner Accent */}
              <div
                className="hidden sm:block absolute -top-3 -right-3 w-20 h-20 rounded-tr-2xl border-t-2 border-r-2 border-[#C6A18B]/75 pointer-events-none"
                aria-hidden="true"
              />

              {/* Main Portrait Container */}
              <motion.div
                layoutId="hero-portrait-frame"
                transition={{ duration: 0.45, ease: easeEditorial }}
                style={
                  isReducedMotion
                    ? undefined
                    : {
                        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                        transition: 'transform 220ms ease-out',
                      }
                }
                className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#513C46] hover:border-[#C6A18B]/80 bg-[#3A2932] shadow-2xl transition-colors duration-300 group"
              >
                <img
                  src="/profile.jpeg"
                  alt="Krupa B T - Portrait"
                  decoding="async"
                  className="w-full h-full object-cover object-top select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle Editorial Vignette */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#171316]/65 via-[#171316]/15 to-transparent"
                  aria-hidden="true"
                />
              </motion.div>
            </div>
          </div>

        </div>
      </div>

      {/* Minimal Bottom Architectural Rule (No scroll prompt or text clutter) */}
      <div className="relative z-10 w-full border-t border-[#513C46]/50 h-4" aria-hidden="true" />
    </motion.section>
  );
}
