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
      className="relative scroll-mt-20 sm:scroll-mt-24 py-20 sm:py-28 lg:py-32 bg-[#EDE4D8] dark:bg-[#1A1815] text-[#292522] dark:text-[#F5EFEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="A little about me"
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

      <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        
        {/* Single Main Heading: A little about me. (28-32px) */}
        <h2
          className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-[#292522] dark:text-[#F5EFEB] leading-[1.25] mb-8"
          style={{
            transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible || isReducedMotion ? 1 : 0,
            transform: isVisible || isReducedMotion ? 'translateY(0px)' : 'translateY(18px)',
          }}
        >
          A little about me.
        </h2>

        {/* Paragraph Content - 15px to 16px, comfortable line spacing */}
        <div
          className="space-y-5 text-[#5F5750] dark:text-[#D1C8C0] text-[15px] sm:text-base leading-[1.8] max-w-2xl"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 120ms',
            opacity: isVisible || isReducedMotion ? 1 : 0,
            transform: isVisible || isReducedMotion ? 'translateY(0px)' : 'translateY(20px)',
          }}
        >
          <p>
            I'm <span className="text-[#292522] dark:text-[#F5EFEB] font-medium">Krupa B T</span>, currently pursuing a Bachelor of Engineering in Information Science Engineering at Garden City University, Bengaluru, with a CGPA of <span className="text-[#A8875A] dark:text-[#C4A67B] font-medium">9.22/10</span>.
          </p>
          <p>
            I have knowledge of Python, SQL, Artificial Intelligence, database management and web technologies. I enjoy solving problems, exploring new technologies and building practical applications.
          </p>
          <p>
            This portfolio reflects my projects, experiences and continuous learning journey.
          </p>

          {/* Small, subtle closing tagline using accent color */}
          <p className="pt-2 text-sm sm:text-[15px] font-medium text-[#A8875A] dark:text-[#C4A67B] tracking-normal">
            Curiosity. Creativity. Code.
          </p>
        </div>

      </div>
    </section>
  );
}
