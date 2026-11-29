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
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#141210]/80 backdrop-blur-md transition-all duration-300 animate-in fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Details`}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#FFFCF7] dark:bg-[#1E1B18] text-[#292522] dark:text-[#F5EFEB] rounded-[28px] border border-[#DED3C5] dark:border-[#38332E] shadow-2xl flex flex-col overflow-hidden font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar with Close Button */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#DED3C5] dark:border-[#38332E] bg-[#EDE4D8]/40 dark:bg-[#181513]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-serif font-bold text-[#A8875A] dark:text-[#C4A67B] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#EDE4D8] dark:bg-[#25211D] border border-[#DED3C5] dark:border-[#38332E]">
              PROJECT {project.number}
            </span>
            <span className="text-xs font-serif text-[#7D736A] dark:text-[#9E9389] uppercase tracking-wider hidden sm:inline">
              {project.subtitle}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#292522] dark:hover:text-[#F5EFEB] hover:bg-[#EDE4D8] dark:hover:bg-[#2A2622] transition-colors focus:outline-none focus:ring-2 focus:ring-[#A8875A] cursor-pointer"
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
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-[#DED3C5] dark:border-[#38332E] bg-[#EDE4D8]/20 dark:bg-[#141210] shadow-md group">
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
              <span className="text-xs font-serif tracking-[0.18em] uppercase text-[#7D736A] dark:text-[#9E9389] font-medium sm:hidden">
                {project.subtitle}
              </span>
              {project.stat && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE4D8] dark:bg-[#25211D] border border-[#DED3C5] dark:border-[#38332E] text-xs font-serif text-[#A8875A] dark:text-[#C4A67B] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                  <span>{project.stat}</span>
                </div>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#292522] dark:text-[#F5EFEB] leading-snug">
              {project.title}
            </h3>

            {/* Action Links Row */}
            <div className="flex flex-wrap items-center gap-3 mt-5">
              {project.demoUrl && !project.demoUrl.includes('localhost') && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold tracking-[0.14em] uppercase text-[#F7F3ED] dark:text-[#141210] bg-[#292522] dark:bg-[#C4A67B] hover:bg-[#A8875A] dark:hover:bg-[#D8BC93] hover:text-[#292522] dark:hover:text-[#141210] transition-colors shadow-md cursor-pointer"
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-[0.14em] uppercase text-[#292522] dark:text-[#F5EFEB] bg-[#EDE4D8]/80 dark:bg-[#25211D] hover:bg-[#EDE4D8] dark:hover:bg-[#2F2A25] border border-[#DED3C5] dark:border-[#38332E] transition-colors shadow-xs cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />
                  <span>GITHUB REPO</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                </a>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h4 className="text-xs font-serif tracking-[0.2em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
              OVERVIEW
            </h4>
            <p className="text-base sm:text-lg text-[#5F5750] dark:text-[#D1C8C0] font-normal leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Features and Engineering Highlights */}
          {project.details && project.details.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-[#DED3C5] dark:border-[#38332E]">
              <h4 className="text-xs font-serif tracking-[0.2em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
                KEY FEATURES & TECHNICAL IMPLEMENTATION
              </h4>
              <div className="space-y-3">
                {project.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 text-sm sm:text-base text-[#5F5750] dark:text-[#D1C8C0] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B] mt-1 flex-shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Tech Stack */}
          {project.tech && project.tech.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-[#DED3C5] dark:border-[#38332E]">
              <h4 className="text-xs font-serif tracking-[0.2em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
                TECHNOLOGY STACK
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1.5 text-xs font-serif text-[#292522] dark:text-[#F5EFEB] bg-[#EDE4D8]/80 dark:bg-[#25211D] border border-[#DED3C5] dark:border-[#38332E] rounded-lg"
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
    <div className="group rounded-[24px] bg-[#FFFCF7] dark:bg-[#1E1B18] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] card-hover-subtle transition-all duration-300 shadow-[0_8px_30px_-6px_rgba(41,37,34,0.06)] dark:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.35)] flex flex-col overflow-hidden h-full">
      {/* Screenshot Container with Subtle Zoom & Custom Cursor Indicator */}
      <div
        className="relative w-full aspect-[16/10] overflow-hidden bg-[#EDE4D8]/40 dark:bg-[#141210] border-b border-[#DED3C5] dark:border-[#38332E] cursor-pointer"
        data-cursor="view-project"
        onClick={() => onSelectProject(project)}
      >
        {primaryImage && !imgError ? (
          <>
            <img
              src={primaryImage}
              alt={`${project.title} Preview`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-[#292522]/40 dark:bg-[#141210]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center pointer-events-none">
              <span className="px-4 py-2 rounded-xl bg-[#FFFCF7]/95 dark:bg-[#24201D]/95 text-[#292522] dark:text-[#F5EFEB] text-xs font-serif font-bold tracking-wider flex items-center gap-2 shadow-lg">
                <Maximize2 className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                VIEW DETAILS
              </span>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-serif text-[#7D736A] dark:text-[#9E9389]">
            {project.title}
          </div>
        )}

        {/* Project Number Pill */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#FFFCF7]/90 dark:bg-[#24201D]/90 backdrop-blur-md border border-[#DED3C5] dark:border-[#38332E] text-[11px] font-serif font-bold text-[#A8875A] dark:text-[#C4A67B] shadow-xs">
          {project.number}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-5">
        <div className="space-y-2.5">
          {/* Subtitle */}
          <div className="text-[11px] font-serif tracking-[0.16em] uppercase text-[#7D736A] dark:text-[#9E9389] font-medium">
            {project.subtitle}
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelectProject(project)}
            className="text-xl sm:text-2xl font-bold tracking-tight text-[#292522] dark:text-[#F5EFEB] leading-snug cursor-pointer group-hover:text-[#A8875A] dark:group-hover:text-[#C4A67B] transition-colors duration-200"
          >
            {project.title}
          </h3>

          {/* Short 1-2 line description */}
          <p className="text-sm text-[#5F5750] dark:text-[#D1C8C0] leading-relaxed line-clamp-2">
            {project.description}
          </p>

          {/* Main Technology Stack Pills (Top 4-5) */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-[11px] font-serif text-[#292522] dark:text-[#F5EFEB] bg-[#EDE4D8]/70 dark:bg-[#25211D] border border-[#DED3C5] dark:border-[#38332E] rounded-md"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="px-2 py-1 text-[11px] font-serif text-[#7D736A] dark:text-[#9E9389]">
                +{project.tech.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-4 border-t border-[#DED3C5]/60 dark:border-[#38332E]/60 flex flex-wrap items-center gap-2.5">
          {/* GitHub button */}
          {(project.githubUrl || project.github) && (
            <a
              href={project.githubUrl || project.github}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic="true"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-serif font-bold tracking-wider uppercase text-[#292522] dark:text-[#F5EFEB] bg-[#EDE4D8]/80 dark:bg-[#25211D] hover:bg-[#EDE4D8] dark:hover:bg-[#2D2824] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] transition-all duration-200 hover:-translate-y-0.5 shadow-2xs group/btn"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GithubIcon className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B] transition-colors group-hover/btn:text-[#24292E] dark:group-hover/btn:text-[#F0F6FC]" />
              <span>GitHub</span>
            </a>
          )}

          {/* Live Demo button */}
          {project.demoUrl && !project.demoUrl.includes('localhost') && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic="true"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-serif font-bold tracking-wider uppercase text-[#F7F3ED] dark:text-[#141210] bg-[#292522] dark:bg-[#C4A67B] hover:bg-[#A8875A] dark:hover:bg-[#D8BC93] hover:text-[#292522] dark:hover:text-[#141210] border border-[#292522] dark:border-[#C4A67B] transition-all duration-200 hover:-translate-y-0.5 shadow-xs group/demo"
              aria-label={`Open live demo of ${project.title}`}
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" />
            </a>
          )}

          {/* View Details button */}
          <button
            onClick={() => onSelectProject(project)}
            data-magnetic="true"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-serif font-bold tracking-wider uppercase text-[#A8875A] dark:text-[#C4A67B] bg-transparent hover:bg-[#EDE4D8]/50 dark:hover:bg-[#25211D] border border-transparent hover:border-[#DED3C5] dark:hover:border-[#38332E] transition-all duration-200 hover:-translate-y-0.5 ml-auto cursor-pointer"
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
  const headerRef = useRef(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 sm:scroll-mt-24 pt-12 sm:pt-16 pb-24 sm:pb-32 lg:pb-36 bg-[#F7F3ED] dark:bg-[#141210] text-[#292522] dark:text-[#F5EFEB] transition-colors duration-300"
      role="region"
      aria-label="Selected Engineering Work"
    >
      {/* Anchor for backward compatibility with #work */}
      <div id="work" className="absolute -top-24 left-0 pointer-events-none" aria-hidden="true" />
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Atmospheric Background Lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/4 right-0 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] rounded-full blur-[170px] pointer-events-none dark:opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(168, 135, 90, 0.08) 0%, rgba(237, 228, 216, 0.4) 50%, transparent 80%)',
          }}
        />
        <div
          className="absolute top-2/3 left-0 w-[550px] h-[550px] rounded-full blur-[160px] pointer-events-none dark:opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(196, 166, 123, 0.06) 0%, rgba(247, 243, 237, 0.5) 50%, transparent 75%)',
          }}
        />
      </div>

      {/* Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header */}
        <div ref={headerRef} className="mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2.5 mb-4 px-3.5 py-1.5 rounded-full bg-[#EDE4D8] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8875A] dark:bg-[#C4A67B] animate-pulse" />
            <span className="text-xs font-serif tracking-[0.25em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
              SELECTED WORK
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#292522] dark:text-[#F5EFEB] max-w-3xl">
            PRACTICAL SYSTEMS & APPLICATIONS.
          </h2>

          <p className="mt-4 text-[#5F5750] dark:text-[#D1C8C0] text-base sm:text-lg font-normal max-w-2xl leading-relaxed">
            Production-oriented architectures spanning AI retrieval-augmented generation, media forensics, e-commerce intelligence, and full-stack web applications.
          </p>
        </div>

        {/* 2-Column Project Gallery on Desktop, 1-Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={(proj) => setSelectedProject(proj)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
