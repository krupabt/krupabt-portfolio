import React, { useState, useEffect, useRef } from 'react';
import { GitMerge, ArrowUpRight, CheckCircle2, GitFork, ChevronDown, ChevronUp } from 'lucide-react';
import { GithubIcon } from './Icons';
import { openSourceData } from '../data/portfolioData';

export default function OpenSourceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedItems, setExpandedItems] = useState({});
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

  const toggleExpand = (id) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="open-source"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#171316] text-[#F2EAE5] transition-colors duration-300 border-b border-[#513C46]"
      role="region"
      aria-label="Open Source Contributions"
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
            Work — Open Source
          </span>
          <h2 className="font-display text-[32px] sm:text-[38px] font-bold tracking-tight text-[#F2EAE5]">
            Open Source Contributions
          </h2>
        </div>

        {/* Repository Showcase Cards */}
        <div className="space-y-8">
          {openSourceData.map((item) => {
            const isExpanded = Boolean(expandedItems[item.id]);

            return (
              <div
                key={item.id}
                className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#30232A] border border-[#513C46] hover:border-[#986B79] card-hover-subtle transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 group"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
                }}
              >
                {/* Left Rail: Status & Repository Metadata */}
                <div className="lg:col-span-4 flex flex-col justify-between space-y-5 p-5 rounded-xl bg-[#241B20] border border-[#513C46]">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171316] border border-[#754C59] text-[#F2EAE5] text-xs font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[#C6A18B]" />
                      <GitMerge className="w-3.5 h-3.5 text-[#C6A18B]" />
                      <span>Merged Pull Request</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171316] border border-[#513C46] text-[11px] font-mono text-[#C6A18B] uppercase tracking-wider ml-2 lg:ml-0">
                      <GitFork className="w-3.5 h-3.5" />
                      <span>{item.type}</span>
                    </div>

                    <div className="pt-2">
                      <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#BDAFB4] mb-1">
                        Repository
                      </div>
                      <div className="text-xs font-mono text-[#BDAFB4] break-all">
                        {item.repoName}
                      </div>
                    </div>
                  </div>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs text-[#F2EAE5] bg-[#171316] border border-[#513C46] rounded-md font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Main Content */}
                <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EAE5] tracking-tight group-hover:text-[#C6A18B] transition-colors duration-250">
                      {item.project}
                    </h3>

                    <p className="text-base text-[#BDAFB4] font-normal leading-relaxed">
                      {item.description}
                    </p>

                    {item.highlights && item.highlights.length > 0 && (
                      <div>
                        <button
                          onClick={() => toggleExpand(item.id)}
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C6A18B] hover:text-[#F2EAE5] transition-colors duration-200 cursor-pointer"
                          aria-expanded={isExpanded}
                        >
                          <span>{isExpanded ? 'Hide Implementation Highlights' : 'View Implementation Highlights'}</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>

                        {isExpanded && (
                          <div className="mt-4 space-y-3 p-5 rounded-xl bg-[#171316] border border-[#513C46] animate-in fade-in duration-250">
                            {item.highlights.map((highlight, hIdx) => (
                              <div key={hIdx} className="flex items-start gap-3 text-sm font-normal text-[#BDAFB4] leading-relaxed">
                                <CheckCircle2 className="w-4 h-4 text-[#C6A18B] mt-0.5 flex-shrink-0" />
                                <span>{highlight}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action Links */}
                  <div className="pt-4 border-t border-[#513C46] flex flex-wrap items-center gap-3">
                    <a
                      href={item.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-hover-effect group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#F2EAE5] bg-[#754C59] hover:bg-[#986B79] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                      aria-label="View Merged Pull Request on GitHub"
                    >
                      <GitMerge className="w-4 h-4" />
                      <span>VIEW MERGED PR</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>

                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-hover-effect group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#F2EAE5] bg-[#171316] hover:bg-[#392932] border border-[#513C46] hover:border-[#986B79] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                      aria-label="View Original GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4 text-[#C6A18B]" />
                      <span>REPOSITORY</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>

                    {item.branchUrl && (
                      <a
                        href={item.branchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-hover-effect group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#C6A18B] hover:text-[#F2EAE5] bg-transparent hover:bg-[#171316] border border-transparent hover:border-[#513C46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                        aria-label="View My Contribution Branch"
                      >
                        <span>MY BRANCH</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    )}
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
