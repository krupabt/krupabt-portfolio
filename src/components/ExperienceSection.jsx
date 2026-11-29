import React, { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, CheckCircle2, Sparkles, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { experienceData, trainingProgrammesData } from '../data/portfolioData';

export default function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedIndices, setExpandedIndices] = useState({});
  const sectionRef = useRef(null);

  useEffect(() => {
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

  const toggleExpand = (idx) => {
    setExpandedIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 lg:py-36 bg-[#F7F3ED] dark:bg-[#141210] text-[#292522] dark:text-[#F5EFEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Professional Experience"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Atmospheric Background Lighting */}
      <div
        className="absolute top-1/4 left-10 w-[600px] h-[600px] rounded-full blur-[170px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(168, 135, 90, 0.08) 0%, rgba(237, 228, 216, 0.40) 50%, transparent 80%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-8 w-[480px] h-[480px] rounded-full blur-[160px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(196, 166, 123, 0.06) 0%, rgba(247, 243, 237, 0.45) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header */}
        <div
          className="mb-14 sm:mb-20"
          style={{
            transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(24px)',
          }}
        >
          <div className="inline-flex items-center gap-2.5 mb-4 px-3.5 py-1.5 rounded-full bg-[#EDE4D8] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8875A] dark:bg-[#C4A67B] animate-pulse" />
            <span className="text-xs font-serif tracking-[0.25em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
              EXPERIENCE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#292522] dark:text-[#F5EFEB] max-w-2xl">
            PRACTICAL ENGINEERING.
          </h2>
          <p className="mt-4 text-[#5F5750] dark:text-[#D1C8C0] text-base sm:text-lg font-normal max-w-xl leading-relaxed">
            Applied software development, hands-on application logic, database architecture, and quality testing.
          </p>
        </div>

        {/* Vertical Timeline Container with Visible Growing Line */}
        <div className="relative pl-7 sm:pl-10 space-y-10 sm:space-y-12">
          
          {/* Base Track Line */}
          <div className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-[2px] bg-[#DED3C5] dark:bg-[#38332E] overflow-hidden rounded-full">
            <div
              className="w-full bg-gradient-to-b from-[#A8875A] via-[#C4A67B] to-[#DED3C5] dark:to-[#38332E] rounded-full"
              style={{
                transition: 'height 1200ms cubic-bezier(0.22, 1, 0.36, 1)',
                height: isVisible ? '100%' : '0%',
                boxShadow: isVisible ? '0 0 12px rgba(168, 135, 90, 0.3)' : 'none',
              }}
            />
          </div>

          {experienceData.map((exp, idx) => {
            const isExpanded = Boolean(expandedIndices[idx]);

            return (
              <div
                key={idx}
                className="relative group"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${250 + idx * 180}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
                }}
              >
                
                {/* Timeline Pulsing Node */}
                <div
                  className="absolute -left-[24px] sm:-left-[32px] top-6 sm:top-8 w-4 h-4 rounded-full bg-[#FFFCF7] dark:bg-[#24201D] border-2 border-[#A8875A] dark:border-[#C4A67B] flex items-center justify-center shadow-[0_0_10px_rgba(168,135,90,0.35)] z-10"
                  style={{
                    transition: 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                    transitionDelay: `${300 + idx * 180}ms`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'scale(1)' : 'scale(0.5)',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8875A] dark:bg-[#C4A67B] animate-ping" />
                </div>

                {/* Internship Experience Card */}
                <div className="p-6 sm:p-8 md:p-9 rounded-[22px] bg-[#FFFCF7] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] card-hover-subtle transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(41,37,34,0.06)] dark:shadow-[0_8px_28px_-6px_rgba(0,0,0,0.3)] space-y-5">
                  
                  {/* Meta Row: Role, Company, Period, Location */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#DED3C5] dark:border-[#38332E] pb-5">
                    <div className="min-w-0 flex-1">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE4D8]/80 dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] text-[11px] font-serif text-[#A8875A] dark:text-[#C4A67B] font-bold uppercase tracking-wider mb-2">
                        <span>{exp.type || 'Internship'}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#292522] dark:text-[#F5EFEB] tracking-tight leading-snug">
                        {exp.role}
                      </h3>
                      <div className="text-base font-bold text-[#A8875A] dark:text-[#C4A67B] mt-1 font-serif">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-serif text-[#7D736A] dark:text-[#9E9389] flex-shrink-0 sm:pt-1">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EDE4D8]/80 dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] shadow-2xs">
                        <Calendar className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B] flex-shrink-0" />
                        <span className="font-semibold text-[#292522] dark:text-[#F5EFEB]">{exp.period}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EDE4D8]/80 dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] shadow-2xs">
                        <MapPin className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B] flex-shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Short Description Always Visible */}
                  <p className="text-sm sm:text-base text-[#5F5750] dark:text-[#D1C8C0] leading-relaxed font-normal">
                    {exp.shortDesc || exp.bullets[0].replace(/\*\*/g, '')}
                  </p>

                  {/* Expandable Details Container */}
                  {isExpanded && (
                    <div className="space-y-4 pt-4 border-t border-[#DED3C5] dark:border-[#38332E] animate-in fade-in duration-300">
                      <div className="text-xs font-serif tracking-[0.18em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
                        KEY RESPONSIBILITIES & ACCOMPLISHMENTS
                      </div>

                      {/* Complete Resume Bullets */}
                      <div className="space-y-3">
                        {exp.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-3 text-sm sm:text-base font-normal text-[#5F5750] dark:text-[#D1C8C0] leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] mt-1 flex-shrink-0" />
                            <span>
                              {typeof bullet === 'string' && bullet.includes('**')
                                ? bullet.split(/(\*\*.*?\*\*)/g).map((part, i) =>
                                    part.startsWith('**') && part.endsWith('**') ? (
                                      <strong key={i} className="font-bold text-[#292522] dark:text-[#F5EFEB]">
                                        {part.slice(2, -2)}
                                      </strong>
                                    ) : (
                                      part
                                    )
                                  )
                                : bullet}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Complete Tech Pills */}
                      <div className="pt-3">
                        <div className="text-[11px] font-serif tracking-[0.16em] uppercase text-[#7D736A] dark:text-[#9E9389] mb-2 font-medium">
                          TECHNOLOGIES & WORKFLOWS
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-3 py-1 text-xs font-serif text-[#292522] dark:text-[#F5EFEB] bg-[#EDE4D8] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] rounded-lg"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Expand / Collapse Button */}
                  <div className="pt-2">
                    <button
                      onClick={() => toggleExpand(idx)}
                      className="inline-flex items-center gap-2 text-xs font-serif font-bold tracking-wider uppercase text-[#A8875A] dark:text-[#C4A67B] hover:text-[#292522] dark:hover:text-[#F5EFEB] py-1 transition-colors cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Complete Responsibilities & Tech'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─────────────────────────────────────────────────────────────
            TRAINING & PROFESSIONAL DEVELOPMENT SUBSECTION
            (Kept separate from internships as required)
        ───────────────────────────────────────────────────────────── */}
        {trainingProgrammesData && trainingProgrammesData.length > 0 && (
          <div
            className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-[#DED3C5] dark:border-[#38332E]"
            style={{
              transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: '300ms',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0px)' : 'translateY(24px)',
            }}
          >
            {/* Subsection Eyebrow & Header */}
            <div className="mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-2.5 mb-3 px-3.5 py-1.5 rounded-full bg-[#EDE4D8] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                <span className="text-xs font-serif tracking-[0.22em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
                  TRAINING & DEVELOPMENT
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#292522] dark:text-[#F5EFEB]">
                Specialized Learning Programmes.
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#5F5750] dark:text-[#D1C8C0] max-w-xl leading-relaxed">
                Competitive technical learning cohorts and industry upskilling tracks building future-ready engineering competencies.
              </p>
            </div>

            {/* Programme Cards */}
            <div className="space-y-6">
              {trainingProgrammesData.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 md:p-9 rounded-[22px] bg-[#FFFCF7] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] card-hover-subtle transition-all duration-300 shadow-[0_8px_28px_-6px_rgba(41,37,34,0.06)] dark:shadow-[0_8px_28px_-6px_rgba(0,0,0,0.3)] space-y-5 group"
                >
                  {/* Meta Row: Type, Title, Organization, Cohort, Track, Status, Period */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#DED3C5] dark:border-[#38332E] pb-5">
                    <div className="space-y-2 min-w-0 flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE4D8]/80 dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] text-[11px] font-serif text-[#A8875A] dark:text-[#C4A67B] font-bold uppercase tracking-wider">
                        <Sparkles className="w-3 h-3 text-[#A8875A] dark:text-[#C4A67B]" />
                        <span>{item.type}</span>
                      </div>
                      
                      <h4 className="text-xl sm:text-2xl font-bold text-[#292522] dark:text-[#F5EFEB] tracking-tight group-hover:text-[#A8875A] dark:group-hover:text-[#C4A67B] transition-colors duration-250 leading-snug">
                        {item.programme}
                      </h4>

                      <div className="flex flex-wrap items-center gap-2 text-sm text-[#5F5750] dark:text-[#D1C8C0] font-serif">
                        <span className="font-bold text-[#A8875A] dark:text-[#C4A67B]">{item.organization}</span>
                        <span className="text-[#DED3C5] dark:text-[#38332E]">·</span>
                        <span className="font-semibold text-[#292522] dark:text-[#F5EFEB]">{item.cohort}</span>
                        <span className="text-[#DED3C5] dark:text-[#38332E]">·</span>
                        <span className="text-[#7D736A] dark:text-[#9E9389] font-medium">Learning Track: {item.track}</span>
                      </div>
                    </div>

                    {/* Status Pill & Year */}
                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2.5 flex-shrink-0">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE4D8] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] text-xs font-serif font-bold text-[#292522] dark:text-[#F5EFEB] shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
                        <span>{item.status}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-serif text-[#7D736A] dark:text-[#9E9389] px-1">
                        <Calendar className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                        <span>{item.period}</span>
                      </div>
                    </div>
                  </div>

                  {/* Accurate Description */}
                  <p className="text-sm sm:text-base text-[#5F5750] dark:text-[#D1C8C0] leading-relaxed font-normal">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-3 pt-1">
                    {item.highlights.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-3.5 text-sm sm:text-base font-normal text-[#5F5750] dark:text-[#D1C8C0] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] mt-1 flex-shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags & Certificate Link */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#DED3C5] dark:border-[#38332E]">
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 text-xs font-serif text-[#292522] dark:text-[#F5EFEB] bg-[#EDE4D8] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] rounded-lg"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {item.certificateImage && (
                      <a
                        href="#certifications"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-serif font-bold tracking-wider uppercase text-[#292522] dark:text-[#F5EFEB] bg-[#EDE4D8] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] hover:text-[#A8875A] dark:hover:text-[#C4A67B] transition-all duration-200 shadow-xs whitespace-nowrap self-start sm:self-auto flex-shrink-0"
                      >
                        <Award className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                        <span>View Certificate</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
