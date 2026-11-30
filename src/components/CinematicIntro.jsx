import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Sun, Moon, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function CinematicIntro({ onStartEnter }) {
  const { theme, toggleTheme, isDark } = useTheme();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    // Fast, crisp cinematic entrance (under 300ms so button is immediately accessible)
    const timer = setTimeout(() => setIsLoaded(true), 60);

    return () => {
      clearTimeout(timer);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Subtle cursor-responsive background and portrait movement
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
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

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

  const triggerEnter = (targetSection = 'home') => {
    if (isExiting) return;
    setIsExiting(true);
    
    setTimeout(() => {
      if (onStartEnter) {
        onStartEnter(targetSection);
      }
    }, 400);
  };

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerEnter('home');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExiting]);

  const bgOffsetX = isReducedMotion ? 0 : mousePos.x * -18;
  const bgOffsetY = isReducedMotion ? 0 : mousePos.y * -18;
  const portraitOffsetX = isReducedMotion ? 0 : mousePos.x * 12;
  const portraitOffsetY = isReducedMotion ? 0 : mousePos.y * 12;
  const textOffsetX = isReducedMotion ? 0 : mousePos.x * 6;
  const textOffsetY = isReducedMotion ? 0 : mousePos.y * 6;

  return (
    <section
      id="welcome"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#F7F3ED] dark:bg-[#141210] text-[#292522] dark:text-[#F5EFEB] select-none overflow-hidden transition-colors duration-300 font-sans"
      style={{
        transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1), filter 400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease',
        transform: isExiting ? 'scale(1.02) translateY(-8px)' : 'scale(1)',
        filter: isExiting ? 'blur(6px)' : 'none',
        opacity: isExiting ? 0 : 1,
      }}
      role="region"
      aria-label="Welcome to Krupa B T's Portfolio"
    >
      {/* ─────────────────────────────────────────────────────────────
          THEME SWITCHER TOGGLE
      ───────────────────────────────────────────────────────────── */}
      <div className="absolute top-5 right-5 sm:top-8 sm:right-10 z-30 flex items-center gap-3">
        <button
          onClick={toggleTheme}
          data-magnetic="true"
          className="p-2.5 text-[#5F5750] hover:text-[#292522] dark:text-[#D1C8C0] dark:hover:text-[#F5EFEB] bg-[#FFFCF7]/90 dark:bg-[#24201D]/90 backdrop-blur-md border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] rounded-xl cursor-pointer flex items-center justify-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          title={isDark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-[#C4A67B] transition-transform duration-250 hover:rotate-45" />
          ) : (
            <Moon className="w-4 h-4 text-[#A8875A] transition-transform duration-250 hover:-rotate-12" />
          )}
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          LAYERED SHADES & ABSTRACT ARTWORK MESH
      ───────────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden z-0"
        style={{
          transform: `translate3d(${bgOffsetX}px, ${bgOffsetY}px, 0)`,
          transition: 'transform 300ms ease-out',
        }}
        aria-hidden="true"
      >
        {/* Layer 1: Warm ambient radial light sources */}
        <div
          className="absolute -top-32 right-1/4 w-[750px] h-[750px] rounded-full blur-[170px] pointer-events-none opacity-80 dark:opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(168, 135, 90, 0.16) 0%, rgba(237, 228, 216, 0.45) 50%, transparent 75%)',
          }}
        />
        <div
          className="absolute -bottom-24 left-1/4 w-[650px] h-[650px] rounded-full blur-[160px] pointer-events-none opacity-80 dark:opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(196, 166, 123, 0.14) 0%, rgba(222, 211, 197, 0.4) 50%, transparent 75%)',
          }}
        />

        {/* Layer 2: Geometric fine line art rings */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none opacity-[0.25] dark:opacity-[0.18]"
          viewBox="0 0 900 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="450" cy="450" r="280" stroke="#A8875A" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="450" cy="450" r="380" stroke="#C4A67B" strokeWidth="1" opacity="0.6" />
          <circle cx="450" cy="450" r="440" stroke="#DED3C5" strokeWidth="0.75" strokeDasharray="2 12" />
        </svg>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN BALANCED EDITORIAL COMPOSITION
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 lg:px-12 py-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">

        {/* LEFT COLUMN: Typography & Actions */}
        <div
          className="w-full lg:w-3/5 flex flex-col items-center lg:items-start text-center lg:text-left"
          style={{
            transform: isReducedMotion ? 'none' : `translate3d(${textOffsetX}px, ${textOffsetY}px, 0)`,
            transition: 'transform 250ms ease-out',
          }}
        >
          {/* Eyebrow Label */}
          <div
            style={{
              transition: 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0px)' : 'translateY(16px)',
            }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EDE4D8] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] shadow-2xs mb-5 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A8875A] dark:bg-[#C4A67B] animate-pulse" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#A8875A] dark:text-[#C4A67B]">
                Welcome to my portfolio
              </span>
            </div>
          </div>

          {/* Full Name - Krupa B T (60-76px responsive clamp) */}
          <h1
            className="text-[38px] min-[400px]:text-[46px] sm:text-[56px] md:text-[64px] lg:text-[72px] xl:text-[76px] font-semibold tracking-[-0.025em] text-[#292522] dark:text-[#F5EFEB] leading-[1.08] mb-5 sm:mb-6"
            style={{
              transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 80ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 80ms',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0px)' : 'translateY(20px)',
            }}
          >
            Krupa B T
          </h1>

          {/* Identity Subtitle & Location */}
          <div
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-8 sm:mb-10 text-[#5F5750] dark:text-[#D1C8C0]"
            style={{
              transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 160ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 160ms',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0px)' : 'translateY(18px)',
            }}
          >
            <span className="text-base sm:text-lg font-medium text-[#292522] dark:text-[#F5EFEB]">
              Information Science Engineering
            </span>

            <span className="hidden sm:inline text-[#DED3C5] dark:text-[#38332E]">·</span>

            <div className="inline-flex items-center gap-1.5 text-sm sm:text-base text-[#7D736A] dark:text-[#9E9389]">
              <MapPin className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />
              <span>Bengaluru, India</span>
            </div>
          </div>

          {/* Explore Portfolio Action Button */}
          <div
            style={{
              transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 220ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 220ms',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0px)' : 'translateY(16px)',
            }}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                triggerEnter('home');
              }}
              data-magnetic="true"
              className="btn-hover-effect group inline-flex items-center gap-3 px-8 sm:px-9 py-4 text-sm font-semibold tracking-wider text-[#F7F3ED] dark:text-[#141210] rounded-xl bg-[#292522] dark:bg-[#C4A67B] hover:bg-[#A8875A] dark:hover:bg-[#D8BC93] hover:text-[#292522] dark:hover:text-[#141210] border border-[#292522] dark:border-[#C4A67B] hover:border-[#A8875A] dark:hover:border-[#D8BC93] shadow-[0_6px_24px_rgba(41,37,34,0.18)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.4)] transition-all duration-250 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
              aria-label="Explore Portfolio"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Framed Portrait */}
        <div
          className="w-full lg:w-2/5 flex justify-center items-center relative py-2"
          style={{
            transform: isReducedMotion ? 'none' : `translate3d(${portraitOffsetX}px, ${portraitOffsetY}px, 0)`,
            transition: 'transform 300ms ease-out',
          }}
        >
          {/* Ambient Glow behind portrait */}
          <div
            className="absolute w-60 sm:w-72 lg:w-80 h-72 sm:h-80 lg:h-96 rounded-3xl bg-gradient-to-b from-[#A8875A]/25 via-[#C4A67B]/15 to-transparent blur-xl pointer-events-none"
            style={{
              transition: 'opacity 800ms ease-out',
              opacity: isLoaded ? 0.7 : 0,
            }}
          />

          {/* Foreground Portrait Frame */}
          <div
            className="relative w-56 sm:w-64 lg:w-72 h-72 sm:h-80 lg:h-96 rounded-3xl overflow-hidden border border-[#DED3C5] dark:border-[#38332E] shadow-[0_20px_45px_-10px_rgba(41,37,34,0.14)] dark:shadow-[0_20px_45px_-10px_rgba(0,0,0,0.45)] bg-[#FFFCF7] dark:bg-[#24201D] group"
            style={{
              transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 120ms',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(0.96)',
            }}
          >
            <img
              src="/profile.jpeg"
              alt="Krupa B T - Portrait"
              className="w-full h-full object-cover object-top filter contrast-[1.02] select-none transition-transform duration-500 group-hover:scale-[1.025]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/35 dark:from-[#141210]/45 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#DED3C5]/40 dark:ring-[#38332E]/50 pointer-events-none" />
          </div>
        </div>

      </div>
    </section>
  );
}
