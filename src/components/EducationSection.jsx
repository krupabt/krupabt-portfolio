import React, { useState, useEffect, useRef } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function EducationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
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
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#241B20] text-[#F2EAE5] overflow-hidden transition-colors duration-300 border-b border-[#513C46]"
      role="region"
      aria-label="Academic Education"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header */}
        <div
          className="mb-10 sm:mb-12"
          style={{
            transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
          }}
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C6A18B] block mb-2">
            Education
          </span>
          <h2 className="font-display text-[32px] sm:text-[38px] font-bold tracking-tight text-[#F2EAE5]">
            Academic Background
          </h2>
        </div>

        {/* 2-Column Side-by-Side Academic Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {educationData.map((edu, idx) => {
            const staggerDelay = 100 + idx * 100;

            return (
              <div
                key={idx}
                className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-[#30232A] border border-[#513C46] hover:border-[#986B79] card-hover-subtle transition-all duration-300 flex flex-col justify-between space-y-5 shadow-lg shadow-black/20"
                style={{
                  transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
                }}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono text-[#C6A18B] uppercase tracking-[0.14em] font-semibold">
                      {edu.period}
                    </span>
                    {edu.score && (
                      <span className="px-3.5 py-1 rounded-full bg-[#392932] border border-[#C6A18B]/40 text-[#C6A18B] text-xs font-semibold whitespace-nowrap">
                        {edu.score}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2EAE5] tracking-tight leading-snug">
                    {edu.degree}
                  </h3>

                  <div className="text-sm text-[#BDAFB4] font-normal flex flex-wrap items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#C6A18B] flex-shrink-0" />
                    <span className="font-medium text-[#F2EAE5]">{edu.institution}</span>
                    <span className="text-[#513C46]">·</span>
                    <MapPin className="w-3.5 h-3.5 text-[#C6A18B] flex-shrink-0" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                {edu.highlights && (
                  <p className="text-sm text-[#BDAFB4] leading-relaxed font-normal pt-4 border-t border-[#513C46]">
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
