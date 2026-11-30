import React, { useState, useEffect, useRef } from 'react';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function EducationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Triggers reliably when entering viewport across desktop and mobile
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05, rootMargin: '50px 0px 0px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 lg:py-36 bg-[#EDE4D8] dark:bg-[#1A1815] text-[#292522] dark:text-[#F5EFEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Academic Education"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* ─────────────────────────────────────────────────────────────
          ATMOSPHERIC BRONZE & CHAMPAGNE LIGHT SOURCES
      ───────────────────────────────────────────────────────────── */}
      <div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[170px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(168, 135, 90, 0.08) 0%, rgba(222, 211, 197, 0.40) 50%, transparent 80%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-[480px] h-[480px] rounded-full blur-[160px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(196, 166, 123, 0.06) 0%, rgba(247, 243, 237, 0.5) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header: Single Main Heading (28-32px, semibold) */}
        <div
          className="mb-10 sm:mb-12 text-center flex flex-col items-center"
          style={{
            transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(25px)',
          }}
        >
          <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-[#292522] dark:text-[#F5EFEB]">
            Education
          </h2>
        </div>

        {/* Slide Items */}
        <div className="space-y-6 sm:space-y-8">
          {educationData.map((edu, idx) => {
            const staggerDelay = 150 + idx * 150;

            return (
              <div
                key={idx}
                className="p-6 sm:p-8 md:p-10 rounded-[22px] bg-[#FFFCF7] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] card-hover-subtle transition-all duration-300 shadow-[0_6px_24px_-4px_rgba(41,37,34,0.06)] dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.3)] space-y-4"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="text-xs text-[#A8875A] dark:text-[#C4A67B] uppercase tracking-wider font-bold">
                      {edu.period}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#292522] dark:text-[#F5EFEB] tracking-tight">
                      {edu.degree}
                    </h3>
                    <div className="text-sm text-[#5F5750] dark:text-[#D1C8C0] font-normal flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] flex-shrink-0" />
                      <span>{edu.institution}</span>
                      <span className="text-[#DED3C5] dark:text-[#38332E]">·</span>
                      <MapPin className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B] flex-shrink-0" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  {edu.score && (
                    <div className="self-start px-3.5 py-1.5 rounded-full bg-[#EDE4D8] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] text-[#A8875A] dark:text-[#C4A67B] text-xs font-bold whitespace-nowrap shadow-sm">
                      {edu.score}
                    </div>
                  )}
                </div>

                {edu.highlights && (
                  <p className="text-sm sm:text-base text-[#5F5750] dark:text-[#D1C8C0] leading-relaxed font-normal pt-3 border-t border-[#DED3C5] dark:border-[#38332E]">
                    {edu.highlights}
                  </p>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
