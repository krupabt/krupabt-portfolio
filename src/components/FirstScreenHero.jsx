import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function FirstScreenHero() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);
    return () => motionQuery.removeEventListener('change', handleMotionChange);
  }, []);

  // Subtle Parallax for mouse movement on desktop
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
      const nx = (e.clientX / innerWidth) * 2 - 1;
      const ny = (e.clientY / innerHeight) * 2 - 1;
      targetX = nx * 10;
      targetY = ny * 10;
    };

    const updateParallax = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      setMouseOffset({
        x: Math.round(currentX * 10) / 10,
        y: Math.round(currentY * 10) / 10,
      });

      rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(updateParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion]);

  const scrollToSection = (e, id) => {
    if (e) e.preventDefault();
    const hashTarget = `#${id}`;
    if (window.location.hash !== hashTarget) {
      window.history.pushState({ section: id, entered: true }, '', hashTarget);
    }
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 76;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: Math.max(0, targetPos), behavior: 'smooth' });
    }
  };

  const easeEditorial = [0.22, 1, 0.36, 1];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-10 text-[#292522] dark:text-[#F5EFEB] overflow-hidden transition-colors duration-500"
      role="region"
      aria-label="Home and Personal Introduction"
    >
      <div id="hero" className="absolute top-0 left-0" />

      {/* Subtle Atmosphere Lighting */}
      <div
        className="absolute top-1/4 right-0 lg:right-16 w-[600px] sm:w-[720px] h-[600px] sm:h-[720px] rounded-full blur-[160px] pointer-events-none transition-transform duration-700 ease-out z-0 dark:opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(168, 135, 90, 0.10) 0%, rgba(237, 228, 216, 0.4) 50%, transparent 80%)',
          transform: isReducedMotion
            ? 'none'
            : `translate3d(${-mouseOffset.x * 1.4}px, ${-mouseOffset.y * 1.4}px, 0)`,
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 left-2 lg:left-10 w-[450px] h-[450px] rounded-full blur-[150px] pointer-events-none z-0 dark:opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(196, 166, 123, 0.08) 0%, rgba(247, 243, 237, 0.5) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* Main Asymmetrical Editorial Viewport */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full my-auto z-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* LEFT SIDE: Editorial Personal Content */}
          <div
            className="lg:col-span-7 flex flex-col items-start space-y-5 text-left transition-transform duration-500 ease-out"
            style={{
              transform: isReducedMotion
                ? 'none'
                : `translate3d(${mouseOffset.x * 0.2}px, ${mouseOffset.y * 0.2}px, 0)`,
            }}
          >
            {/* Identity Label */}
            <motion.p
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: isReducedMotion ? 0 : 0.12, ease: easeEditorial }}
              className="text-sm sm:text-base font-medium text-[#A8875A] dark:text-[#C4A67B] tracking-normal"
            >
              Information Science Engineering Student
            </motion.p>

            {/* Main Name: Krupa B T (52-64px on desktop) */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.18, ease: easeEditorial }}
            >
              <h1 className="text-[40px] sm:text-[48px] md:text-[52px] lg:text-[58px] xl:text-[62px] font-semibold tracking-[-0.02em] leading-[1.08] text-[#292522] dark:text-[#F5EFEB] lg:whitespace-nowrap">
                Krupa B T
              </h1>
            </motion.div>

            {/* Short Introduction */}
            <motion.p
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.26, ease: easeEditorial }}
              className="text-[#5F5750] dark:text-[#D1C8C0] text-[17px] sm:text-lg font-normal leading-relaxed max-w-xl"
            >
              {personalInfo.supportingStatement}
            </motion.p>

            {/* Academic Context */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.34, ease: easeEditorial }}
              className="space-y-1.5 pt-1 text-base text-[#5F5750] dark:text-[#D1C8C0] font-normal"
            >
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] flex-shrink-0" />
                <span className="font-medium text-[#292522] dark:text-[#F5EFEB]">
                  {personalInfo.education}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm sm:text-[15px] text-[#5F5750] dark:text-[#D1C8C0] pl-6">
                <span>Garden City University</span>
                <span className="text-[#DED3C5] dark:text-[#38332E]">·</span>
                <span className="text-[#A8875A] dark:text-[#C4A67B] font-medium">CGPA: 9.22/10</span>
              </div>
              <div className="flex items-center gap-2 pl-6 text-sm text-[#7D736A] dark:text-[#9E9389]">
                <MapPin className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B] flex-shrink-0" />
                <span>Bengaluru, India</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: isReducedMotion ? 0 : 0.42, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-3 pt-3"
            >
              {/* Primary Action: View My Work */}
              <button
                onClick={(e) => scrollToSection(e, 'projects')}
                data-magnetic="true"
                className="btn-hover-effect group relative inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-medium text-[15px] text-[#F7F3ED] dark:text-[#141210] bg-[#292522] dark:bg-[#C4A67B] hover:bg-[#A8875A] dark:hover:bg-[#D8BC93] hover:text-[#292522] dark:hover:text-[#141210] border border-[#292522] dark:border-[#C4A67B] hover:border-[#A8875A] dark:hover:border-[#D8BC93] shadow-[0_4px_16px_rgba(41,37,34,0.14)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.35)] transition-all duration-250 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
              >
                <span>View My Work</span>
                <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>

              {/* Secondary Action: View Resume */}
              <button
                onClick={(e) => scrollToSection(e, 'experience')}
                data-magnetic="true"
                className="btn-hover-effect group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-[15px] text-[#292522] dark:text-[#F5EFEB] hover:text-[#A8875A] dark:hover:text-[#C4A67B] bg-[#FFFCF7] dark:bg-[#24201D] hover:bg-[#EDE4D8] dark:hover:bg-[#2D2824] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] shadow-2xs transition-all duration-250 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
                aria-label="View Resume and Experience"
              >
                <span>View Resume</span>
                <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>

              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                className="btn-hover-effect group inline-flex items-center gap-2 px-4.5 py-3 rounded-xl font-medium text-[15px] text-[#292522] dark:text-[#F5EFEB] hover:text-[#24292E] dark:hover:text-[#F0F6FC] bg-[#FFFCF7] dark:bg-[#24201D] hover:bg-[#EDE4D8] dark:hover:bg-[#2D2824] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#24292E]/50 dark:hover:border-[#F0F6FC]/50 shadow-2xs transition-all duration-250 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] transition-colors duration-200 group-hover:text-[#24292E] dark:group-hover:text-[#F0F6FC] group-hover:scale-105" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                className="btn-hover-effect group inline-flex items-center gap-2 px-4.5 py-3 rounded-xl font-medium text-[15px] text-[#292522] dark:text-[#F5EFEB] hover:text-[#0A66C2] dark:hover:text-[#0A66C2] bg-[#FFFCF7] dark:bg-[#24201D] hover:bg-[#EDE4D8] dark:hover:bg-[#2D2824] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#0A66C2]/60 dark:hover:border-[#0A66C2]/60 shadow-2xs transition-all duration-250 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2]"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] transition-colors duration-200 group-hover:text-[#0A66C2] group-hover:scale-105" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* LeetCode */}
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                className="btn-hover-effect group inline-flex items-center gap-2 px-4.5 py-3 rounded-xl font-medium text-[15px] text-[#292522] dark:text-[#F5EFEB] hover:text-[#FFA116] dark:hover:text-[#FFA116] bg-[#FFFCF7] dark:bg-[#24201D] hover:bg-[#EDE4D8] dark:hover:bg-[#2D2824] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#FFA116]/60 dark:hover:border-[#FFA116]/60 shadow-2xs transition-all duration-250 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA116]"
                aria-label="LeetCode Profile"
              >
                <LeetcodeIcon className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] transition-colors duration-200 group-hover:text-[#FFA116] group-hover:scale-105" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Shared-Element Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-4 lg:py-6">
            <div
              className="relative w-64 sm:w-72 lg:w-[340px] xl:w-[360px] group transition-transform duration-500 ease-out"
              style={{
                transform: isReducedMotion
                  ? 'none'
                  : `translate3d(${-mouseOffset.x * 0.3}px, ${-mouseOffset.y * 0.3}px, 0)`,
              }}
            >
              {/* Layered editorial offset frame */}
              <div
                className="absolute -top-3 -right-3 w-full h-full rounded-[26px] border border-[#A8875A]/30 dark:border-[#C4A67B]/25 pointer-events-none transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />

              {/* Shared-Element Transition Container (matches layoutId in CinematicIntro) */}
              <motion.div
                layoutId="hero-portrait-frame"
                transition={{ duration: 0.75, ease: easeEditorial }}
                className="relative aspect-[4/5] rounded-[24px] overflow-hidden border border-[#DED3C5] dark:border-[#38332E] group-hover:border-[#A8875A]/60 dark:group-hover:border-[#C4A67B]/60 transition-colors duration-500 shadow-[0_18px_45px_rgba(41,37,34,0.12)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)] bg-[#FFFCF7] dark:bg-[#24201D]"
              >
                <img
                  src="/profile.jpeg"
                  alt="Krupa B T - Portrait"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292522]/15 dark:from-[#141210]/20 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 rounded-[24px] ring-1 ring-inset ring-[#DED3C5]/40 dark:ring-[#38332E]/50 pointer-events-none" />
              </motion.div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: isReducedMotion ? 0 : 0.55, ease: easeEditorial }}
        className="relative z-10 w-full flex justify-center px-4"
      >
        <button
          onClick={(e) => scrollToSection(e, 'about')}
          className="btn-hover-effect flex flex-col items-center justify-center gap-2 pt-2 px-3 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A] dark:focus-visible:ring-[#C4A67B] rounded-lg py-1 bg-transparent border-0"
          aria-label="Scroll to About section"
        >
          <span className="text-xs tracking-wide text-[#7D736A] dark:text-[#9E9389] group-hover:text-[#292522] dark:group-hover:text-[#F5EFEB] transition-colors duration-250 whitespace-nowrap">
            Scroll to explore
          </span>
          <div className="w-[1px] h-6 bg-gradient-to-b from-[#A8875A]/70 dark:from-[#C4A67B]/70 to-transparent group-hover:h-8 transition-all duration-250" />
        </button>
      </motion.div>
    </section>
  );
}
