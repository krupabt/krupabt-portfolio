import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, X, Maximize2, ExternalLink, Code2, Sparkles, Layers, Info } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';

// Comprehensive Project Detail Modal
function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasImages = project.images && project.images.length > 0;
  const primaryImage = hasImages ? project.images[0] : null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#18181B]/80 backdrop-blur-md transition-all duration-300 animate-in fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Details`}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#242428] dark:bg-[#1E1B18] text-[#F1EEEB] dark:text-[#F1EEEB] rounded-[28px] border border-[#34343A] dark:border-[#34343A] shadow-2xl flex flex-col overflow-hidden font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar with Close Button */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#34343A] dark:border-[#34343A] bg-[#242428]/40 dark:bg-[#181513]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#C68B96] dark:text-[#C68B96] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A]">
              PROJECT {project.number}
            </span>
            <span className="text-xs text-[#BDB8BC] dark:text-[#BDB8BC] uppercase tracking-wider hidden sm:inline">
              {project.subtitle}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full text-[#BDB8BC] dark:text-[#BDB8BC] hover:text-[#F1EEEB] dark:hover:text-[#F1EEEB] hover:bg-[#242428] dark:hover:bg-[#2A2622] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C68B96] cursor-pointer"
            aria-label="Close Project Details (Esc)"
            title="Close (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 md:p-10 space-y-8">
          {/* Main Visual Screenshot */}
          {primaryImage && (
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-[#34343A] dark:border-[#34343A] bg-[#242428]/20 dark:bg-[#18181B] shadow-md group">
              <img
                src={primaryImage}
                alt={`${project.title} Interface Screenshot`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          {/* Title & Metadata */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xs tracking-[0.18em] uppercase text-[#BDB8BC] dark:text-[#BDB8BC] font-medium sm:hidden">
                {project.subtitle}
              </span>
              {project.stat && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] text-xs text-[#C68B96] dark:text-[#C68B96] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96]" />
                  <span>{project.stat}</span>
                </div>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB] leading-snug">
              {project.title}
            </h3>

            {/* Action Links Row */}
            <div className="flex flex-wrap items-center gap-3 mt-5">
              {project.demoUrl && !project.demoUrl.includes('localhost') && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold tracking-[0.14em] uppercase text-[#F1EEEB] dark:text-[#18181B] bg-[#302B2D] dark:bg-[#C68B96] hover:bg-[#C68B96] dark:hover:bg-[#D9BD96] hover:text-[#F1EEEB] dark:hover:text-[#18181B] transition-colors shadow-md cursor-pointer"
                >
                  <span>LIVE DEMO</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {(project.githubUrl || project.github) && (
                <a
                  href={project.githubUrl || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-[0.14em] uppercase text-[#F1EEEB] dark:text-[#F1EEEB] bg-[#242428]/80 dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2F2A25] border border-[#34343A] dark:border-[#34343A] transition-colors shadow-xs cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />
                  <span>GITHUB REPO</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96]" />
                </a>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#C68B96] dark:text-[#C68B96] font-bold">
              OVERVIEW
            </h4>
            <p className="text-base sm:text-lg text-[#BDB8BC] dark:text-[#BDB8BC] font-normal leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Features and Engineering Highlights */}
          {project.details && project.details.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-[#34343A] dark:border-[#34343A]">
              <h4 className="text-xs tracking-[0.2em] uppercase text-[#C68B96] dark:text-[#C68B96] font-bold">
                KEY FEATURES & TECHNICAL IMPLEMENTATION
              </h4>
              <div className="space-y-3">
                {project.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 text-sm sm:text-base text-[#BDB8BC] dark:text-[#BDB8BC] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96] mt-1 flex-shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Tech Stack */}
          {project.tech && project.tech.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-[#34343A] dark:border-[#34343A]">
              <h4 className="text-xs tracking-[0.2em] uppercase text-[#C68B96] dark:text-[#C68B96] font-bold">
                TECHNOLOGY STACK
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1.5 text-xs text-[#F1EEEB] dark:text-[#F1EEEB] bg-[#242428]/80 dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] rounded-lg"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 2-Column Gallery Project Card
function ProjectCard({ project, onSelectProject }) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const hasImages = project.images && project.images.length > 0;
  const primaryImage = hasImages ? project.images[0] : null;

  return (
    <div
      id={`project-${project.id}`}
      className="scroll-mt-24 group rounded-[24px] bg-[#242428] dark:bg-[#1E1B18] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] card-hover-subtle transition-all duration-300 shadow-[0_8px_30px_-6px_rgba(41,37,34,0.06)] dark:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.35)] flex flex-col overflow-hidden h-full"
    >
      {/* Screenshot Container with Subtle Zoom & Custom Cursor Indicator */}
      <div
        className="relative w-full aspect-[16/10] overflow-hidden bg-[#242428]/40 dark:bg-[#18181B] border-b border-[#34343A] dark:border-[#34343A] cursor-pointer"
        data-cursor="view-project"
        onClick={() => onSelectProject(project)}
      >
        {primaryImage && !imgError ? (
          <>
            <img
              src={primaryImage}
              alt={`${project.title} Preview`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-[#302B2D]/40 dark:bg-[#18181B]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center pointer-events-none">
              <span className="px-4 py-2 rounded-xl bg-[#242428]/95 dark:bg-[#242428]/95 text-[#F1EEEB] dark:text-[#F1EEEB] text-xs font-bold tracking-wider flex items-center gap-2 shadow-lg">
                <Maximize2 className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96]" />
                VIEW DETAILS
              </span>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-[#BDB8BC] dark:text-[#BDB8BC]">
            {project.title}
          </div>
        )}

        {/* Project Number Pill */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#242428]/90 dark:bg-[#242428]/90 backdrop-blur-md border border-[#34343A] dark:border-[#34343A] text-[11px] font-bold text-[#C68B96] dark:text-[#C68B96] shadow-xs">
          {project.number}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-5">
        <div className="space-y-2.5">
          {/* Subtitle */}
          <div className="text-[11px] tracking-[0.16em] uppercase text-[#BDB8BC] dark:text-[#BDB8BC] font-medium">
            {project.subtitle}
          </div>

          {/* Title: 22-24px, semibold */}
          <h3
            onClick={() => onSelectProject(project)}
            className="text-[21px] sm:text-[23px] font-semibold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB] leading-snug cursor-pointer group-hover:text-[#C68B96] dark:group-hover:text-[#C68B96] transition-colors duration-200"
          >
            {project.title}
          </h3>

          {/* Short 1-2 line description: 17px */}
          <p className="text-[16px] sm:text-[17px] text-[#BDB8BC] dark:text-[#BDB8BC] leading-relaxed line-clamp-2">
            {project.description}
          </p>

          {/* Main Technology Stack Pills (Top 4-5) */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-[11px] text-[#F1EEEB] dark:text-[#F1EEEB] bg-[#242428]/70 dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] rounded-md"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="px-2 py-1 text-[11px] text-[#BDB8BC] dark:text-[#BDB8BC]">
                +{project.tech.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-4 border-t border-[#34343A]/60 dark:border-[#34343A]/60 flex flex-wrap items-center gap-2.5">
          {/* GitHub button */}
          {(project.githubUrl || project.github) && (
            <a
              href={project.githubUrl || project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold tracking-wider uppercase text-[#F1EEEB] dark:text-[#F1EEEB] bg-[#242428]/80 dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] transition-all duration-200 hover:-translate-y-0.5 shadow-2xs group/btn"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GithubIcon className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96] transition-colors group-hover/btn:text-[#24292E] dark:group-hover/btn:text-[#F0F6FC]" />
              <span>GitHub</span>
            </a>
          )}

          {/* Live Demo button */}
          {project.demoUrl && !project.demoUrl.includes('localhost') && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold tracking-wider uppercase text-[#F1EEEB] dark:text-[#18181B] bg-[#302B2D] dark:bg-[#C68B96] hover:bg-[#C68B96] dark:hover:bg-[#D9BD96] hover:text-[#F1EEEB] dark:hover:text-[#18181B] border border-[#302B2D] dark:border-[#C68B96] transition-all duration-200 hover:-translate-y-0.5 shadow-xs group/demo"
              aria-label={`Open live demo of ${project.title}`}
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
            </a>
          )}

          {/* View Details button */}
          <button
            onClick={() => onSelectProject(project)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold tracking-wider uppercase text-[#C68B96] dark:text-[#C68B96] bg-transparent hover:bg-[#242428]/50 dark:hover:bg-[#242428] border border-transparent hover:border-[#34343A] dark:hover:border-[#34343A] transition-all duration-200 hover:-translate-y-0.5 ml-auto cursor-pointer"
            aria-label={`View full details of ${project.title}`}
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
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
      id="projects"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-24 sm:pb-32 lg:pb-36 bg-[#242428] dark:bg-[#242428] text-[#F1EEEB] dark:text-[#F1EEEB] transition-colors duration-300"
      role="region"
      aria-label="Selected Engineering Work"
    >
      {/* Anchor for backward compatibility with #work */}
      <div id="work" className="absolute -top-24 left-0 pointer-events-none" aria-hidden="true" />
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />
{/* Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header: Single Main Heading (30-36px, semibold) */}
        <div
          className="mb-10 sm:mb-12"
          style={{
            transition: 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
          }}
        >
          <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB]">
            Projects
          </h2>
        </div>

        {/* 2-Column Project Gallery on Desktop, 1-Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project, idx) => (
            <div
              key={project.id}
              style={{
                transition: 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                transitionDelay: `${Math.min(idx * 70, 280)}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
              }}
            >
              <ProjectCard
                project={project}
                onSelectProject={(proj) => setSelectedProject(proj)}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
