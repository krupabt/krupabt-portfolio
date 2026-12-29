import React, { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, CheckCircle2, Award, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';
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
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#171316] text-[#F2EAE5] overflow-hidden transition-colors duration-300 border-b border-[#513C46]"
      role="region"
      aria-label="Professional Experience"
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
            Experience
          </span>
          <h2 className="font-display text-[32px] sm:text-[38px] font-bold tracking-tight text-[#F2EAE5]">
            Internships & Practice
          </h2>
        </div>

        {/* Editorial Vertical Timeline for Internships */}
        <div className="relative pl-6 sm:pl-9 border-l border-[#513C46] space-y-8">
          {experienceData.map((exp, idx) => {
            const isExpanded = Boolean(expandedIndices[idx]);

            return (
              <div
                key={idx}
                className="relative p-6 sm:p-8 rounded-2xl bg-[#30232A] border border-[#513C46] hover:border-[#986B79] card-hover-subtle transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 shadow-lg shadow-black/20"
                style={{
                  transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${100 + idx * 90}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
                }}
              >
                {/* Timeline Node Marker */}
                <span
                  className="absolute -left-[31px] sm:-left-[43px] top-8 w-3.5 h-3.5 rounded-full bg-[#C6A18B] ring-4 ring-[#171316] border border-[#754C59]"
                  aria-hidden="true"
                />

                {/* Left Column (4 cols): Role, Company, Period, Location, Live Project Link */}
                <div className="lg:col-span-4 flex flex-col justify-between space-y-4 lg:border-r lg:border-[#513C46] lg:pr-8">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#241B20] border border-[#513C46] text-[11px] font-mono text-[#C6A18B] uppercase tracking-wider mb-3">
                      <span>{exp.type || 'Internship'}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2EAE5] tracking-tight leading-snug">
                      {exp.role}
                    </h3>
                    <div className="text-base font-semibold text-[#C6A18B] mt-1">
                      {exp.company}
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-[#BDAFB4]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#C6A18B] flex-shrink-0" />
                      <span className="font-medium text-[#F2EAE5]">{exp.period}</span>
                    </div>
                    {exp.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#986B79] flex-shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                    )}
                  </div>

                  {exp.projectLink && (
                    <div className="pt-1">
                      <a
                        href={exp.projectLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#F2EAE5] bg-[#754C59] hover:bg-[#986B79] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                        aria-label={`Open ${exp.projectLink.label} live project`}
                      >
                        <span>{exp.projectLink.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Right Column (8 cols): Summary + Expandable Responsibilities & Tech */}
                <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base text-[#BDAFB4] leading-relaxed font-normal">
                      {exp.shortDesc || exp.bullets[0].replace(/\*\*/g, '')}
                    </p>

                    {isExpanded && (
                      <div className="space-y-4 pt-4 border-t border-[#513C46] animate-in fade-in duration-250">
                        <div className="text-xs font-mono tracking-[0.16em] uppercase text-[#C6A18B] font-semibold">
                          Key Responsibilities & Accomplishments
                        </div>

                        <div className="space-y-3">
                          {exp.bullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-3 text-sm sm:text-base font-normal text-[#BDAFB4] leading-relaxed">
                              <CheckCircle2 className="w-4 h-4 text-[#C6A18B] mt-1 flex-shrink-0" />
                              <span>
                                {typeof bullet === 'string' && bullet.includes('**')
                                  ? bullet.split(/(\*\*.*?\*\*)/g).map((part, i) =>
                                      part.startsWith('**') && part.endsWith('**') ? (
                                        <strong key={i} className="font-semibold text-[#F2EAE5]">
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

                        <div className="pt-2">
                          <div className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#BDAFB4] mb-2">
                            Technologies & Workflows
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((t) => (
                              <span
                                key={t}
                                className="px-3 py-1 text-xs text-[#F2EAE5] bg-[#171316] border border-[#513C46] rounded-lg font-medium"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <button
                      onClick={() => toggleExpand(idx)}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C6A18B] hover:text-[#F2EAE5] py-1 transition-colors cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Complete Responsibilities & Tech'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Training & Professional Development Subsection (Separate from Internships) */}
        {trainingProgrammesData && trainingProgrammesData.length > 0 && (
          <div
            className="mt-14 sm:mt-16 pt-12 border-t border-[#513C46]"
            style={{
              transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: '220ms',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
            }}
          >
            <div className="mb-8">
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#C6A18B] block mb-2">
                Training & Development
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F2EAE5]">
                Specialized Learning Programmes
              </h3>
            </div>

            <div className="space-y-6">
              {trainingProgrammesData.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-2xl bg-[#30232A] border border-[#513C46] hover:border-[#986B79] card-hover-subtle transition-all duration-300 space-y-5 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#513C46] pb-5">
                    <div className="space-y-2 min-w-0 flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171316] border border-[#513C46] text-[11px] font-mono text-[#C6A18B] uppercase tracking-wider">
                        <span>{item.type}</span>
                      </div>
                      
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-[#F2EAE5] tracking-tight group-hover:text-[#C6A18B] transition-colors duration-250 leading-snug">
                        {item.programme}
                      </h4>

                      <div className="flex flex-wrap items-center gap-2 text-sm text-[#BDAFB4]">
                        <span className="font-semibold text-[#C6A18B]">{item.organization}</span>
                        <span className="text-[#513C46]">·</span>
                        <span className="font-medium text-[#F2EAE5]">{item.cohort}</span>
                        <span className="text-[#513C46]">·</span>
                        <span>Learning Track: {item.track}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 flex-shrink-0">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171316] border border-[#513C46] text-xs font-semibold text-[#F2EAE5]">
                        <span className="w-2 h-2 rounded-full bg-[#C6A18B]" />
                        <span>{item.status}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs text-[#BDAFB4] px-1 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#C6A18B]" />
                        <span>{item.period}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#BDAFB4] leading-relaxed font-normal">
                    {item.description}
                  </p>

                  <div className="space-y-3 pt-1">
                    {item.highlights.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-3 text-sm sm:text-base font-normal text-[#BDAFB4] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#C6A18B] mt-1 flex-shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#513C46]">
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 text-xs text-[#F2EAE5] bg-[#171316] border border-[#513C46] rounded-lg font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {item.certificateImage && (
                      <a
                        href="#certifications"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#F2EAE5] bg-[#754C59] hover:bg-[#986B79] transition-all duration-200 whitespace-nowrap self-start sm:self-auto flex-shrink-0"
                      >
                        <Award className="w-3.5 h-3.5" />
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
