import React, { useState, useEffect } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import CinematicIntro from '../components/CinematicIntro';
import CinematicBackground from '../components/CinematicBackground';
import Header from '../components/Header';
import FirstScreenHero from '../components/FirstScreenHero';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import OpenSourceSection from '../components/OpenSourceSection';
import SkillsSection from '../components/SkillsSection';
import ExperienceSection from '../components/ExperienceSection';
import EducationSection from '../components/EducationSection';
import CertificationsSection from '../components/CertificationsSection';
import ContactSection from '../components/ContactSection';
import CustomCursor from '../components/CustomCursor';

export default function LandingPage() {
  const [hasEntered, setHasEntered] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      return Boolean(hash && hash !== '#intro');
    }
    return false;
  });

  // Handle direct links, page refreshes, and browser back / forward navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initialHash = window.location.hash;
    if (!initialHash || initialHash === '#intro') {
      // Set initial entry state at the root intro screen
      window.history.replaceState(
        { section: 'intro', entered: false },
        '',
        window.location.pathname + window.location.search
      );
    } else {
      // Direct load with a hash like #work or #about
      const targetId = initialHash.replace('#', '');
      setTimeout(() => {
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'instant' });
        } else {
          const target = document.getElementById(targetId);
          if (target) {
            const headerOffset = 76;
            const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
            window.scrollTo({ top: Math.max(0, targetPos), behavior: 'smooth' });
          }
        }
      }, 150);
    }

    const handlePopState = () => {
      const currentHash = window.location.hash;

      // Navigated back to the intro screen (no hash or #intro)
      if (!currentHash || currentHash === '#intro') {
        setHasEntered(false);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      // Navigated forward or backward to a portfolio section (#home, #work, #about, etc.)
      setHasEntered(true);
      const targetId = currentHash.replace('#', '');
      setTimeout(() => {
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const target = document.getElementById(targetId);
          if (target) {
            const headerOffset = 76;
            const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
            window.scrollTo({ top: Math.max(0, targetPos), behavior: 'smooth' });
          }
        }
      }, 60);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const handleEnterClick = (targetSection = 'home') => {
    const hashTarget = `#${targetSection}`;
    if (window.location.hash !== hashTarget) {
      window.history.pushState(
        { section: targetSection, entered: true },
        '',
        hashTarget
      );
    }
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (targetSection && targetSection !== 'home') {
      setTimeout(() => {
        const target = document.getElementById(targetSection);
        if (target) {
          const headerOffset = 76;
          const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: Math.max(0, targetPos), behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <div
      className={`min-h-screen selection:bg-[#A8875A]/25 dark:selection:bg-[#C4A67B]/30 selection:text-[#292522] dark:selection:text-[#F5EFEB] relative overflow-x-hidden transition-colors duration-700 ease-out ${
        !hasEntered
          ? 'bg-[#FFF2E7] dark:bg-[#30202E] text-[#30202E] dark:text-[#FFF2E7]'
          : 'bg-[#F7F3ED] dark:bg-[#141210] text-[#5F5750] dark:text-[#D1C8C0]'
      }`}
    >
      {/* Premium Ambient Custom Cursor */}
      <CustomCursor />

      <LayoutGroup>
        {!hasEntered ? (
          /* Dedicated First Screen (Editorial Rosewood & Champagne Welcome Page) */
          <CinematicIntro onStartEnter={handleEnterClick} />
        ) : (
          /* Main Portfolio Website (Continuous shared-element reveal) */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Global Cinematic Atmospheric Background System */}
            <CinematicBackground />

            {/* Fixed Editorial Header — Always pinned to top of screen */}
            <Header />

            <main className="relative z-10">
              {/* Stage 1: Home / Personal Intro */}
              <FirstScreenHero />

              {/* Stage 2: About Section */}
              <AboutSection />

              {/* Stage 3: Selected Work */}
              <ProjectsSection />

              {/* Stage 4: Open Source Contributions */}
              <OpenSourceSection />

              {/* Stage 5: Coordinated Experience & Technical Skills */}
              <div className="relative">
                {/* Subsection 1: Experience */}
                <ExperienceSection />

                {/* Subsection 2: Technical Skills */}
                <SkillsSection />
              </div>

              {/* Stage 6: Education */}
              <EducationSection />

              {/* Stage 7: Certifications */}
              <CertificationsSection />

              {/* Stage 8: Contact Final Scene */}
              <ContactSection />
            </main>
          </motion.div>
        )}
      </LayoutGroup>
    </div>
  );
}
