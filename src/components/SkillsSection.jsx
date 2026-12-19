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
      return <Code2 className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    if (norm.includes('database')) {
      return <Database className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    if (norm.includes('web')) {
      return <Globe className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    if (norm.includes('ai')) {
      return <Sparkles className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    if (norm.includes('librar')) {
      return <Layers className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    if (norm.includes('cloud')) {
      return <Cloud className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    if (norm.includes('concept')) {
      return <Cpu className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    if (norm.includes('tool')) {
      return <Wrench className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
    }
    return <Code2 className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />;
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#18181B] dark:bg-[#18181B] text-[#F1EEEB] dark:text-[#F1EEEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Technical Skills"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />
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
          <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB]">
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
                className="p-6 sm:p-7 rounded-[20px] bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] card-hover-subtle transition-all duration-300 shadow-[0_6px_24px_-4px_rgba(41,37,34,0.06)] dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.3)] flex flex-col justify-between group"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
                }}
              >
                <div>
                  {/* Category Title & Badge */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#34343A] dark:border-[#34343A]">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A]">
                        {getCategoryIcon(group.category)}
                      </div>
                      <h3 className="text-sm font-bold text-[#F1EEEB] dark:text-[#F1EEEB] uppercase tracking-[0.14em]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-[11px] text-[#BDB8BC] dark:text-[#BDB8BC] px-2 py-0.5 rounded-full bg-[#242428]/60 dark:bg-[#242428]">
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
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#242428]/80 dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] text-xs text-[#F1EEEB] dark:text-[#F1EEEB] font-medium pill-hover-effect transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs cursor-default shadow-2xs group/pill"
                        >
                          {logo}
                          <span className="group-hover/pill:text-[#C68B96] dark:group-hover/pill:text-[#C68B96] transition-colors duration-200">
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
