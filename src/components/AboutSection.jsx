import React, { useState, useEffect, useRef } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);
    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '40px 0px 0px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 lg:py-36 bg-[#EDE4D8] dark:bg-[#1A1815] text-[#292522] dark:text-[#F5EFEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="A Little About My World"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Atmospheric Ambient Glow */}
      <div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(168, 135, 90, 0.08) 0%, rgba(222, 211, 197, 0.35) 50%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        
        {/* Eyebrow Label */}
        <div
          className="inline-flex items-center gap-2.5 mb-7 sm:mb-9"
          style={{
            transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible || isReducedMotion ? 1 : 0,
            transform: isVisible || isReducedMotion ? 'translateY(0px)' : 'translateY(16px)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-[#A8875A] dark:bg-[#C4A67B]" />
          <span className="font-inter text-xs font-medium tracking-[0.24em] uppercase text-[#A8875A] dark:text-[#C4A67B]">
            A LITTLE ABOUT MY WORLD
          </span>
        </div>

        {/* Tagline Headline - Manrope, Medium Weight, Responsive 32px to 52px, Normal Capitalization */}
        <h2
          className="font-manrope font-medium text-[32px] sm:text-[40px] md:text-[46px] lg:text-[52px] leading-[1.22] text-[#292522] dark:text-[#F5EFEB] tracking-[-0.02em] mb-10 sm:mb-14"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 120ms',
            opacity: isVisible || isReducedMotion ? 1 : 0,
            transform: isVisible || isReducedMotion ? 'translateY(0px)' : 'translateY(22px)',
          }}
        >
          <span className="block text-[#292522] dark:text-[#F5EFEB]">Curiosity starts it.</span>
          <span className="block text-[#292522] dark:text-[#F5EFEB]">Creativity shapes it.</span>
          <span className="block text-[#A8875A] dark:text-[#C4A67B] transition-colors duration-250">Code brings it to life.</span>
        </h2>

        {/* Paragraph Content - Inter, 16px to 18px, comfortable line spacing */}
        <div
          className="font-inter space-y-6 text-[#5F5750] dark:text-[#D1C8C0] text-[16px] sm:text-[17px] md:text-[18px] leading-[1.8] sm:leading-[1.85] max-w-3xl"
          style={{
            transition: 'opacity 850ms cubic-bezier(0.22, 1, 0.36, 1) 240ms, transform 850ms cubic-bezier(0.22, 1, 0.36, 1) 240ms',
            opacity: isVisible || isReducedMotion ? 1 : 0,
            transform: isVisible || isReducedMotion ? 'translateY(0px)' : 'translateY(24px)',
          }}
        >
          <p className="font-inter">
            I'm <span className="text-[#292522] dark:text-[#F5EFEB] font-medium">Krupa B T</span>, currently pursuing a Bachelor of Engineering in Information Science Engineering at Garden City University, Bengaluru, with a CGPA of <span className="text-[#A8875A] dark:text-[#C4A67B] font-medium">9.22/10</span>.
          </p>
          <p className="font-inter">
            I have knowledge of Python, SQL, Artificial Intelligence, database management and web technologies. I enjoy solving problems, exploring emerging technologies and building practical applications.
          </p>
          <p className="font-inter">
            This portfolio is a collection of my projects, experiences, achievements and ideas I'm bringing to life.
          </p>
        </div>

      </div>
    </section>
  );
}
