import React, { useState, useEffect, useRef } from 'react';
import { GitPullRequest, GitMerge, ArrowUpRight, CheckCircle2, GitFork, ChevronDown, ChevronUp } from 'lucide-react';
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
      className="relative scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-24 sm:pb-32 lg:pb-36 bg-[#18181B] dark:bg-[#18181B] text-[#F1EEEB] dark:text-[#F1EEEB] transition-colors duration-300"
      role="region"
      aria-label="Open Source Contributions"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />
<div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header: Single Main Heading (28-32px, semibold) */}
        <div
          className="mb-10 sm:mb-14"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1), transform 800ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(25px)',
          }}
        >
          <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB]">
            Open Source Contributions
          </h2>
        </div>

        {/* Contributions Cards List */}
        <div className="space-y-8">
          {openSourceData.map((item) => {
            const isExpanded = Boolean(expandedItems[item.id]);

            return (
              <div
                key={item.id}
                className="p-6 sm:p-8 md:p-10 lg:p-12 rounded-[24px] bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] card-hover-subtle transition-all duration-300 shadow-[0_10px_35px_-6px_rgba(41,37,34,0.06)] dark:shadow-[0_10px_35px_-6px_rgba(0,0,0,0.35)] space-y-6 group"
                style={{
                  transition: 'opacity 850ms cubic-bezier(0.22, 1, 0.36, 1), transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(25px)',
                }}
              >
                {/* Top Meta Row: Type Badge + Repo + Merged Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#34343A] dark:border-[#34343A] pb-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#242428]/80 dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] text-xs text-[#C68B96] dark:text-[#C68B96] font-bold uppercase tracking-wider shadow-2xs">
                      <GitFork className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96]" />
                      <span>{item.type}</span>
                    </div>

                    <span className="text-xs font-mono text-[#BDB8BC] dark:text-[#BDB8BC]">
                      {item.repoName}
                    </span>
                  </div>

                  {/* Clear Merged Status Badge */}
                  <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-1.5 rounded-full bg-[#242428] dark:bg-[#242428] border border-[#C68B96]/40 dark:border-[#C68B96]/40 text-[#F1EEEB] dark:text-[#F1EEEB] text-xs font-bold shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    <GitMerge className="w-3.5 h-3.5 text-[#8957E5] dark:text-[#A371F7]" />
                    <span>Merged Pull Request</span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#F1EEEB] dark:text-[#F1EEEB] tracking-tight group-hover:text-[#C68B96] dark:group-hover:text-[#C68B96] transition-colors duration-250">
                    {item.project}
                  </h3>
                </div>

                {/* Concise Summary */}
                <p className="text-base sm:text-lg text-[#BDB8BC] dark:text-[#BDB8BC] font-normal leading-relaxed">
                  {item.description}
                </p>

                {/* Technologies Pills */}
                <div className="pt-1">
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs text-[#F1EEEB] dark:text-[#F1EEEB] bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] rounded-lg pill-hover-effect hover:border-[#C68B96] dark:hover:border-[#C68B96] hover:bg-[#242428] dark:hover:bg-[#2C2C32]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expandable Details Button */}
                {item.highlights && item.highlights.length > 0 && (
                  <div className="pt-2">
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#C68B96] dark:text-[#C68B96] hover:text-[#F1EEEB] dark:hover:text-[#F1EEEB] transition-colors duration-200 cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Hide Implementation Highlights' : 'View Implementation Highlights'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-4 space-y-3 p-5 rounded-xl bg-[#242428]/50 dark:bg-[#242428]/70 border border-[#34343A] dark:border-[#34343A] animate-in fade-in slide-in-from-top-2 duration-300">
                        {item.highlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-3 text-sm font-normal text-[#BDB8BC] dark:text-[#BDB8BC] leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96] mt-0.5 flex-shrink-0" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Action Links */}
                <div className="pt-4 border-t border-[#34343A] dark:border-[#34343A] flex flex-wrap items-center gap-3">
                  {/* View Merged PR — Primary Button */}
                  <a
                    href={item.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hover-effect group/btn inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-[0.14em] uppercase text-[#F1EEEB] dark:text-[#18181B] bg-[#302B2D] dark:bg-[#C68B96] hover:bg-[#C68B96] dark:hover:bg-[#D9BD96] hover:text-[#F1EEEB] dark:hover:text-[#18181B] border border-[#302B2D] dark:border-[#C68B96] hover:border-[#C68B96] dark:hover:border-[#D9BD96] shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96] dark:focus-visible:ring-[#C68B96]"
                    aria-label="View Merged Pull Request on GitHub"
                  >
                    <GitMerge className="w-4 h-4 text-[#F1EEEB] dark:text-[#18181B]" />
                    <span>VIEW MERGED PR</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F1EEEB] dark:text-[#18181B] transition-transform duration-250 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>

                  {/* View Repository — Secondary Button */}
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hover-effect group/btn inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-[0.14em] uppercase text-[#F1EEEB] dark:text-[#F1EEEB] hover:text-[#F1EEEB] dark:hover:text-[#F1EEEB] bg-[#242428] dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96] dark:focus-visible:ring-[#C68B96]"
                    aria-label="View Original Repository on GitHub"
                  >
                    <GithubIcon className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />
                    <span>VIEW REPOSITORY</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96] transition-transform duration-250 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>

                  {/* View Contribution Branch — Button */}
                  {item.branchUrl && (
                    <a
                      href={item.branchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-hover-effect group/btn inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-[0.14em] uppercase text-[#F1EEEB] dark:text-[#F1EEEB] hover:text-[#F1EEEB] dark:hover:text-[#F1EEEB] bg-[#242428] dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96] dark:focus-visible:ring-[#C68B96]"
                      title="View My Contribution Branch on GitHub"
                      aria-label="View My Contribution Branch on GitHub"
                    >
                      <GitPullRequest className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />
                      <span>VIEW CONTRIBUTION BRANCH</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96] transition-transform duration-250 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
