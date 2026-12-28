import React, { useState, useEffect } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import CinematicIntro from '../components/CinematicIntro';
import CinematicBackground from '../components/CinematicBackground';
import ScrollProgressBar from '../components/ScrollProgressBar';
import BackToTopButton from '../components/BackToTopButton';
import Header from '../components/Header';
import FirstScreenHero from '../components/FirstScreenHero';
import ProjectsSection from '../components/ProjectsSection';
import OpenSourceSection from '../components/OpenSourceSection';
import SkillsSection from '../components/SkillsSection';
import ExperienceSection from '../components/ExperienceSection';
import EducationSection from '../components/EducationSection';
import CertificationsSection from '../components/CertificationsSection';
import ContactSection from '../components/ContactSection';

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
      className="min-h-screen bg-[#171316] text-[#F2EAE5] selection:bg-[#754C59]/35 selection:text-[#F2EAE5] relative overflow-x-hidden"
    >
      <LayoutGroup>
        <AnimatePresence mode="wait">
          {!hasEntered ? (
            <CinematicIntro key="intro" onStartEnter={handleEnterClick} />
          ) : (
            <motion.div
              key="main-portfolio"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ScrollProgressBar />
              <Header />

              <main className="relative">
                {/* 1. About Me (Warm Ivory) */}
                <FirstScreenHero />

                {/* 2. Technical Skills (Deep Rosewood) */}
                <SkillsSection />

                {/* 3. Experience (Warm Ivory) */}
                <ExperienceSection />

                {/* 4. Work: Projects (Deep Rosewood) & Open Source (Warm Ivory) */}
                <ProjectsSection />
                <OpenSourceSection />

                {/* 5. Education (Deep Rosewood) */}
                <EducationSection />

                {/* 6. Credentials: Certifications (Warm Ivory) */}
                <CertificationsSection />

                {/* 7. Contact (Deep Rosewood) */}
                <ContactSection />
              </main>

              <BackToTopButton />
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </div>
  );
}
