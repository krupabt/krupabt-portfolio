import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function FirstScreenHero() {
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);
    return () => motionQuery.removeEventListener('change', handleMotionChange);
  }, []);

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
      className="relative scroll-mt-20 min-h-[calc(100vh-1rem)] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 bg-[#171316] text-[#F2EAE5] border-b border-[#513C46]"
      role="region"
      aria-label="Introduction and About Me"
    >
      <div id="hero" className="absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN (7 cols): Identity, Academic Metadata, About Me & Actions */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.05, ease: easeEditorial }}
              className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#C6A18B] mb-3"
            >
              <span>01 / About Me</span>
              <span className="text-[#513C46]">—</span>
              <span className="text-[#BDAFB4]">Information Science Engineering</span>
            </motion.div>

            <motion.h1
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.1, ease: easeEditorial }}
              className="font-display text-[40px] sm:text-[50px] lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.06] text-[#F2EAE5] mb-5"
            >
              Krupa B T
            </motion.h1>

            {/* Compact Academic Strip */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.14, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#BDAFB4] pb-6 mb-6 border-b border-[#513C46] w-full"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F2EAE5]">
                <GraduationCap className="w-4 h-4 text-[#C6A18B] flex-shrink-0" />
                {personalInfo.education}
              </span>
              <span className="text-[#513C46]">·</span>
              <span>Garden City University</span>
              <span className="text-[#513C46]">·</span>
              <span className="font-semibold text-[#C6A18B]">CGPA: 9.22/10</span>
              <span className="text-[#513C46]">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#754C59]" />
                Bengaluru, India
              </span>
            </motion.div>

            {/* Exact Requested About Me Content */}
            <motion.div
              id="about"
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: isReducedMotion ? 0 : 0.18, ease: easeEditorial }}
              className="scroll-mt-24 space-y-4 text-[15px] sm:text-base text-[#BDAFB4] leading-[1.75] mb-8 max-w-2xl"
            >
              <p>
                I&apos;m <span className="text-[#F2EAE5] font-medium">Krupa B T</span>, an Information Science Engineering student at Garden City University, Bengaluru, with a CGPA of <span className="text-[#C6A18B] font-medium">9.22/10</span>.
              </p>
              <p>
                I enjoy working with Python, SQL, AI, databases, and web technologies. I like solving problems, learning new technologies, and building practical projects.
              </p>
              <p className="pt-2 text-sm sm:text-[15px] font-semibold text-[#C6A18B] border-l-2 border-[#754C59] pl-3.5">
                Stay curious. Keep learning. Keep building.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: isReducedMotion ? 0 : 0.24, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <button
                onClick={(e) => scrollToSection(e, 'projects')}
                className="group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-[14px] text-[#171316] bg-[#C6A18B] hover:bg-[#F2EAE5] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
              >
                <span>View My Work</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
              </button>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#3A2932] hover:bg-[#302027] border border-[#513C46] hover:border-[#C6A18B] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 text-[#C6A18B] group-hover:text-[#F2EAE5] transition-colors duration-200" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#3A2932] hover:bg-[#302027] border border-[#513C46] hover:border-[#C6A18B] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 text-[#C6A18B] group-hover:text-[#F2EAE5] transition-colors duration-200" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#3A2932] hover:bg-[#302027] border border-[#513C46] hover:border-[#C6A18B] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="LeetCode Profile"
              >
                <LeetcodeIcon className="w-4 h-4 text-[#C6A18B] group-hover:text-[#F2EAE5] transition-colors duration-200" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (5 cols): Editorial Portrait Card */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.14, ease: easeEditorial }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end items-center"
          >
            <div className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[390px] rounded-2xl bg-[#302027] border border-[#513C46] hover:border-[#C6A18B]/70 transition-colors duration-300 p-2.5 shadow-xl group">
              <motion.div
                layoutId="hero-portrait-frame"
                transition={{ duration: 0.45, ease: easeEditorial }}
                className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#3A2932]"
              >
                <img
                  src="/profile.jpeg"
                  alt="Krupa B T - Portrait"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </motion.div>
              <div className="pt-3 pb-1 px-2 flex items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.12em] text-[#BDAFB4]">
                <span>Garden City University</span>
                <span className="text-[#C6A18B]">CGPA 9.22</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
