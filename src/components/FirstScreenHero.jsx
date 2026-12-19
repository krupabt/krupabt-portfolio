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
      className="relative scroll-mt-20 min-h-[calc(100vh-1rem)] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 bg-[#18181B] text-[#F1EEEB] border-b border-[#34343A]"
      role="region"
      aria-label="Introduction and About Me"
    >
      <div id="hero" className="absolute top-0 left-0" />

      {/* Balanced 50:50 Two-Column Layout */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN (50%): Introduction & About Me Content */}
          <div className="order-2 lg:order-1 flex flex-col items-start text-left">
            <motion.p
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: isReducedMotion ? 0 : 0.05, ease: easeEditorial }}
              className="text-sm font-medium text-[#C68B96] mb-1.5"
            >
              Information Science Engineering Student
            </motion.p>

            <motion.h1
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.1, ease: easeEditorial }}
              className="text-[36px] sm:text-[42px] lg:text-[48px] font-semibold tracking-[-0.02em] leading-[1.12] text-[#F1EEEB] mb-3"
            >
              Krupa B T
            </motion.h1>

            {/* Compact Academic Details */}
            <motion.div
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.14, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#BDB8BC] pb-5 mb-5 border-b border-[#34343A] w-full"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F1EEEB]">
                <GraduationCap className="w-4 h-4 text-[#D9BD96] flex-shrink-0" />
                {personalInfo.education}
              </span>
              <span className="text-[#52525B]">·</span>
              <span>Garden City University</span>
              <span className="text-[#52525B]">·</span>
              <span className="text-[#D9BD96] font-medium">CGPA: 9.22/10</span>
              <span className="text-[#52525B]">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C68B96]" />
                Bengaluru, India
              </span>
            </motion.div>

            {/* About Me Content */}
            <motion.div
              id="about"
              initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: isReducedMotion ? 0 : 0.18, ease: easeEditorial }}
              className="scroll-mt-24 space-y-3.5 text-[15px] sm:text-base text-[#BDB8BC] leading-[1.7] mb-7"
            >
              <h2 className="text-[22px] sm:text-[24px] font-semibold text-[#F1EEEB]">
                A little about me.
              </h2>
              <p>
                I'm <span className="text-[#F1EEEB] font-medium">Krupa B T</span>, currently pursuing a Bachelor of Engineering in Information Science Engineering at Garden City University, Bengaluru, with a CGPA of <span className="text-[#D9BD96] font-medium">9.22/10</span>.
              </p>
              <p>
                I have knowledge of Python, SQL, Artificial Intelligence, database management and web technologies. I enjoy solving problems, exploring new technologies and building practical applications.
              </p>
              <p>
                This portfolio reflects my projects, experiences and continuous learning journey.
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
                className="group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-[15px] text-[#18181B] bg-[#C68B96] hover:bg-[#D9BD96] border border-[#C68B96] hover:border-[#D9BD96] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
              >
                <span>View My Work</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
              </button>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-[15px] text-[#F1EEEB] bg-[#242428] hover:bg-[#2C2C32] border border-[#34343A] hover:border-[#C68B96] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 text-[#D9BD96] group-hover:text-[#C68B96] transition-colors duration-200" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDB8BC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-[15px] text-[#F1EEEB] bg-[#242428] hover:bg-[#2C2C32] border border-[#34343A] hover:border-[#C68B96] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 text-[#D9BD96] group-hover:text-[#C68B96] transition-colors duration-200" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDB8BC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-[15px] text-[#F1EEEB] bg-[#242428] hover:bg-[#2C2C32] border border-[#34343A] hover:border-[#C68B96] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
                aria-label="LeetCode Profile"
              >
                <LeetcodeIcon className="w-4 h-4 text-[#D9BD96] group-hover:text-[#C68B96] transition-colors duration-200" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDB8BC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (50%): Balanced Profile Image */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: isReducedMotion ? 0 : 0.14, ease: easeEditorial }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end items-center"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px] group">
              <div
                className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full rounded-2xl bg-[#242428] border border-[#34343A] pointer-events-none"
                aria-hidden="true"
              />
              <motion.div
                layoutId="hero-portrait-frame"
                transition={{ duration: 0.45, ease: easeEditorial }}
                className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#34343A] group-hover:border-[#C68B96]/60 transition-colors duration-300 bg-[#242428]"
              >
                <img
                  src="/profile.jpeg"
                  alt="Krupa B T - Portrait"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
