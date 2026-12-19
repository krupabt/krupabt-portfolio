import React, { useState, useEffect, useRef } from 'react';
import { Code2, Database, Globe, Cpu, Wrench, Sparkles, Layers, Cloud } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { getSkillLogo } from './TechLogos';

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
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

  const getCategoryIcon = (category) => {
    const norm = (category || '').toLowerCase();
    if (norm.includes('programming')) {
      return <Code2 className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    if (norm.includes('database')) {
      return <Database className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    if (norm.includes('web')) {
      return <Globe className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    if (norm.includes('ai')) {
      return <Sparkles className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    if (norm.includes('librar')) {
      return <Layers className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    if (norm.includes('cloud')) {
      return <Cloud className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    if (norm.includes('concept')) {
      return <Cpu className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    if (norm.includes('tool')) {
      return <Wrench className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
    }
    return <Code2 className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />;
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 lg:py-36 bg-[#EDE4D8] dark:bg-[#1A1815] text-[#292522] dark:text-[#F5EFEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Technical Skills"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Atmospheric light glows */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[550px] rounded-full blur-[180px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(168, 135, 90, 0.08) 0%, rgba(222, 211, 197, 0.40) 50%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Subsection Header: Technical Skills (28-32px, semibold) */}
        <div
          className="mb-10 sm:mb-12"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1), transform 800ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(25px)',
          }}
        >
          <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#292522] dark:text-[#F5EFEB]">
            Technical Skills
          </h2>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {skillsData.map((group, idx) => {
            const staggerDelay = 100 + idx * 80;

            return (
              <div
                key={group.category}
                className="p-6 sm:p-7 rounded-[20px] bg-[#FFFCF7] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] card-hover-subtle transition-all duration-300 shadow-[0_6px_24px_-4px_rgba(41,37,34,0.06)] dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.3)] flex flex-col justify-between group"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
                }}
              >
                <div>
                  {/* Category Title & Badge */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#DED3C5] dark:border-[#38332E]">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-[#EDE4D8] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E]">
                        {getCategoryIcon(group.category)}
                      </div>
                      <h3 className="text-sm font-bold text-[#292522] dark:text-[#F5EFEB] uppercase tracking-[0.14em]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-[11px] text-[#7D736A] dark:text-[#9E9389] px-2 py-0.5 rounded-full bg-[#EDE4D8]/60 dark:bg-[#1C1917]">
                      {group.skills.length}
                    </span>
                  </div>

                  {/* Skills Grid/Pills with Official Colored Logos */}
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {group.skills.map((skill) => {
                      const logo = getSkillLogo(skill, "w-4 h-4 flex-shrink-0 transition-transform duration-200 ease-out group-hover/pill:scale-110");
                      return (
                        <div
                          key={skill}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#EDE4D8]/80 dark:bg-[#1C1917] hover:bg-[#FFFCF7] dark:hover:bg-[#2D2824] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] text-xs text-[#292522] dark:text-[#F5EFEB] font-medium pill-hover-effect transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs cursor-default shadow-2xs group/pill"
                        >
                          {logo}
                          <span className="group-hover/pill:text-[#A8875A] dark:group-hover/pill:text-[#C4A67B] transition-colors duration-200">
                            {skill}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
