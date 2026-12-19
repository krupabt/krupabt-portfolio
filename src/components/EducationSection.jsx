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
          observer.disconnect();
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
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#242428] dark:bg-[#242428] text-[#F1EEEB] dark:text-[#F1EEEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Academic Education"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* ─────────────────────────────────────────────────────────────
          ATMOSPHERIC BRONZE & CHAMPAGNE LIGHT SOURCES
      ───────────────────────────────────────────────────────────── */}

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
          <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB]">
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
                className="p-6 sm:p-8 md:p-10 rounded-[22px] bg-[#18181B] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] card-hover-subtle transition-all duration-300 shadow-[0_6px_24px_-4px_rgba(41,37,34,0.06)] dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.3)] space-y-4"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="text-xs text-[#C68B96] dark:text-[#C68B96] uppercase tracking-wider font-bold">
                      {edu.period}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F1EEEB] dark:text-[#F1EEEB] tracking-tight">
                      {edu.degree}
                    </h3>
                    <div className="text-sm text-[#BDB8BC] dark:text-[#BDB8BC] font-normal flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96] flex-shrink-0" />
                      <span>{edu.institution}</span>
                      <span className="text-[#E2D9D2] dark:text-[#34343A]">·</span>
                      <MapPin className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96] flex-shrink-0" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  {edu.score && (
                    <div className="self-start px-3.5 py-1.5 rounded-full bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] text-[#C68B96] dark:text-[#C68B96] text-xs font-bold whitespace-nowrap shadow-sm">
                      {edu.score}
                    </div>
                  )}
                </div>

                {edu.highlights && (
                  <p className="text-sm sm:text-base text-[#BDB8BC] dark:text-[#BDB8BC] leading-relaxed font-normal pt-3 border-t border-[#34343A] dark:border-[#34343A]">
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
