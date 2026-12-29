import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, X, Maximize2 } from 'lucide-react';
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
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#171316]/85 backdrop-blur-md transition-all duration-300 animate-in fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Details`}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#392932] text-[#F2EAE5] rounded-2xl border border-[#513C46] shadow-2xl flex flex-col overflow-hidden font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#513C46] bg-[#241B20]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold text-[#C6A18B] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#171316] border border-[#513C46]">
              PROJECT {project.number}
            </span>
            <span className="text-xs text-[#BDAFB4] uppercase tracking-wider hidden sm:inline">
              {project.subtitle}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#BDAFB4] hover:text-[#F2EAE5] hover:bg-[#171316] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C6A18B] cursor-pointer"
            aria-label="Close Project Details (Esc)"
            title="Close (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 md:p-10 space-y-8">
          {project.images && project.images.length > 0 && (
            <div
              className={`grid gap-4 ${
                project.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {project.images.map((imgSrc, imgIdx) => (
                <div
                  key={imgSrc}
                  className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#513C46] bg-[#171316] shadow-md"
                >
                  <img
                    src={imgSrc}
                    alt={`${project.title} Screenshot ${imgIdx + 1}`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xs tracking-[0.18em] uppercase text-[#BDAFB4] font-medium sm:hidden">
                {project.subtitle}
              </span>
              {project.stat && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171316] border border-[#513C46] text-xs text-[#C6A18B] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A18B]" />
                  <span>{project.stat}</span>
                </div>
              )}
            </div>

            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#F2EAE5] leading-snug">
              {project.title}
            </h3>

            <div className="flex flex-wrap items-center gap-3 mt-5">
              {project.demoUrl && !project.demoUrl.includes('localhost') && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#171316] bg-[#C6A18B] hover:bg-[#F2EAE5] transition-colors shadow-md cursor-pointer"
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-[#F2EAE5] bg-[#171316] hover:bg-[#392932] border border-[#513C46] hover:border-[#986B79] transition-colors cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4 text-[#C6A18B]" />
                  <span>GITHUB REPO</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4]" />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#C6A18B]">
              OVERVIEW
            </h4>
            <p className="text-base sm:text-lg text-[#BDAFB4] font-normal leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.details && project.details.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-[#513C46]">
              <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#C6A18B]">
                KEY FEATURES & TECHNICAL IMPLEMENTATION
              </h4>
              <div className="space-y-3">
                {project.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 text-sm sm:text-base text-[#BDAFB4] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A18B] mt-1 flex-shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.tech && project.tech.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-[#513C46]">
              <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-[#C6A18B]">
                TECHNOLOGY STACK
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1.5 text-xs text-[#F2EAE5] bg-[#171316] border border-[#513C46] rounded-lg"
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

// Architectural Project Card (supports featured split layout and standard grid layout)
function ProjectCard({ project, onSelectProject, featured = false }) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const hasImages = project.images && project.images.length > 0;
  const primaryImage = hasImages ? project.images[0] : null;

  return (
    <div
      id={`project-${project.id}`}
      className={`scroll-mt-24 group rounded-2xl bg-[#30232A] border border-[#513C46] hover:border-[#986B79] card-hover-subtle transition-all duration-300 overflow-hidden h-full ${
        featured ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
      }`}
    >
      {/* Screenshot Container */}
      <div
        className={`relative overflow-hidden bg-[#171316] cursor-pointer ${
          featured
            ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-[#513C46]'
            : 'w-full aspect-[16/10] border-b border-[#513C46]'
        }`}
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
            <div className="absolute inset-0 bg-[#171316]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center pointer-events-none">
              <span className="px-4 py-2 rounded-full bg-[#171316]/95 text-[#F2EAE5] text-xs font-semibold tracking-wider flex items-center gap-2 shadow-lg border border-[#C6A18B]/50">
                <Maximize2 className="w-3.5 h-3.5 text-[#C6A18B]" />
                VIEW DETAILS
              </span>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-[#BDAFB4]">
            {project.title}
          </div>
        )}

        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#171316]/90 backdrop-blur-md border border-[#513C46] text-[11px] font-mono font-semibold text-[#C6A18B]">
          {project.number}
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`p-6 sm:p-7 flex flex-col justify-between space-y-5 ${
          featured ? 'lg:col-span-5 lg:p-8' : 'flex-1'
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#C6A18B] font-semibold">
              {project.subtitle}
            </span>
          </div>

          <h3
            onClick={() => onSelectProject(project)}
            className={`font-display font-bold tracking-tight text-[#F2EAE5] leading-snug cursor-pointer group-hover:text-[#C6A18B] transition-colors duration-200 ${
              featured ? 'text-2xl sm:text-[26px]' : 'text-[20px] sm:text-[22px]'
            }`}
          >
            {project.title}
          </h3>

          <p className={`text-[15px] text-[#BDAFB4] leading-relaxed ${featured ? '' : 'line-clamp-2'}`}>
            {project.description}
          </p>

          {/* Tech Pills */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tech.slice(0, featured ? 6 : 4).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-[11px] text-[#F2EAE5] bg-[#171316] border border-[#513C46] rounded-md"
              >
                {t}
              </span>
            ))}
            {project.tech.length > (featured ? 6 : 4) && (
              <span className="px-2 py-1 text-[11px] text-[#BDAFB4]">
                +{project.tech.length - (featured ? 6 : 4)} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-[#513C46] flex flex-wrap items-center gap-2.5">
          {(project.githubUrl || project.github) && (
            <a
              href={project.githubUrl || project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#F2EAE5] bg-[#171316] hover:bg-[#392932] border border-[#513C46] hover:border-[#986B79] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GithubIcon className="w-3.5 h-3.5 text-[#C6A18B]" />
              <span>GitHub</span>
            </a>
          )}

          {project.demoUrl && !project.demoUrl.includes('localhost') && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#F2EAE5] bg-[#754C59] hover:bg-[#986B79] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] group/demo"
              aria-label={`Open live demo of ${project.title}`}
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
            </a>
          )}

          <button
            onClick={() => onSelectProject(project)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#C6A18B] hover:text-[#F2EAE5] bg-transparent hover:bg-[#171316] border border-transparent hover:border-[#513C46] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ml-auto cursor-pointer"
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

  const [leadProject, ...restProjects] = projectsData;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#241B20] text-[#F2EAE5] transition-colors duration-300 border-b border-[#513C46]"
      role="region"
      aria-label="Selected Engineering Work"
    >
      <div id="work" className="absolute -top-24 left-0 pointer-events-none" aria-hidden="true" />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header */}
        <div
          className="mb-10 sm:mb-12"
          style={{
            transition: 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
          }}
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C6A18B] block mb-2">
            Work — Projects
          </span>
          <h2 className="font-display text-[32px] sm:text-[38px] font-bold tracking-tight text-[#F2EAE5]">
            Featured Projects
          </h2>
        </div>

        <div className="space-y-8 lg:space-y-10">
          {/* Lead Featured Project */}
          {leadProject && (
            <div
              style={{
                transition: 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0px)' : 'translateY(18px)',
              }}
            >
              <ProjectCard
                project={leadProject}
                onSelectProject={(proj) => setSelectedProject(proj)}
                featured
              />
            </div>
          )}

          {/* 2-Column Grid for Remaining Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {restProjects.map((project, idx) => (
              <div
                key={project.id}
                style={{
                  transition: 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${Math.min((idx + 1) * 70, 280)}ms`,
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

      </div>
    </section>
  );
}
