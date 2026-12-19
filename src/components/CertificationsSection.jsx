import React, { useState, useEffect, useRef } from 'react';
import { Award, Calendar, CheckCircle2, Brain, Code2, TrendingUp, Terminal, Maximize2, X, Sparkles, Layers, Cpu, Network, Workflow, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ChevronDown, ChevronUp } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

// Map icon types to Lucide components
const iconMap = {
  Brain: Brain,
  Code2: Code2,
  TrendingUp: TrendingUp,
  Terminal: Terminal,
  Sparkles: Sparkles,
  Award: Award,
  Layers: Layers,
  Cpu: Cpu,
  Network: Network,
  Workflow: Workflow,
};

// Fullscreen Modal / Lightbox with Zoom, Close, and Prev/Next Navigation
function CertificateLightbox({ cert, certList, onClose, onNavigate }) {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setIsZoomed(false);
  }, [cert]);

  useEffect(() => {
    if (!cert) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [cert, onClose, onNavigate]);

  if (!cert || !cert.image) return null;

  const currentIndex = certList.findIndex((c) => c.title === cert.title);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-[#302B2D]/95 dark:bg-[#18181B]/95 backdrop-blur-xl transition-all duration-300 select-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} Certificate Full Preview`}
    >
      {/* Top Action Bar: Counter, Zoom Toggle, Close */}
      <div
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {currentIndex !== -1 && (
          <span className="text-xs font-bold text-[#E2D9D2] px-3 py-1.5 rounded-full bg-[#242428]/10 border border-[#34343A]/20">
            {currentIndex + 1} / {certList.length}
          </span>
        )}

        <button
          onClick={() => setIsZoomed((prev) => !prev)}
          className="p-2.5 sm:p-3 rounded-full bg-[#242428]/10 hover:bg-[#242428]/20 text-[#F1EEEB] border border-[#34343A]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C68B96] cursor-pointer"
          aria-label={isZoomed ? "Zoom Out" : "Zoom In"}
          title={isZoomed ? "Zoom Out" : "Zoom In"}
        >
          {isZoomed ? <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" /> : <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />}
        </button>

        <button
          onClick={onClose}
          className="p-2.5 sm:p-3 rounded-full bg-[#242428]/10 hover:bg-[#242428]/20 text-[#F1EEEB] border border-[#34343A]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C68B96] cursor-pointer"
          aria-label="Close Preview (Esc)"
          title="Close Preview (Esc)"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Prev Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(-1);
        }}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3.5 rounded-full bg-[#242428]/10 hover:bg-[#242428]/25 text-[#F1EEEB] border border-[#34343A]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C68B96] cursor-pointer"
        aria-label="Previous Certificate"
        title="Previous Certificate (Left Arrow)"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(1);
        }}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3.5 rounded-full bg-[#242428]/10 hover:bg-[#242428]/25 text-[#F1EEEB] border border-[#34343A]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C68B96] cursor-pointer"
        aria-label="Next Certificate"
        title="Next Certificate (Right Arrow)"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Main Preview Container */}
      <div
        className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center overflow-auto p-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`relative rounded-xl overflow-hidden border border-[#34343A]/30 shadow-2xl bg-[#242428] transition-transform duration-300 ${
            isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed((prev) => !prev)}
        >
          <img
            src={cert.image}
            alt={`${cert.title} Certificate`}
            className="max-h-[70vh] sm:max-h-[72vh] w-auto max-w-full object-contain"
          />
        </div>

        {/* Caption */}
        <div className="mt-4 text-center px-4">
          <h4 className="text-base sm:text-lg font-bold text-[#F1EEEB] tracking-tight">
            {cert.title}
          </h4>
          <p className="text-xs sm:text-sm text-[#E2D9D2] font-normal mt-0.5">
            {cert.issuer} • Issued {cert.date}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CertificationsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);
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

  // Filter certificates with images for preview navigation
  const certsWithImages = certificationsData.filter((c) => Boolean(c.image));

  const handleNavigate = (direction) => {
    if (!activeCertificate) return;
    const currentIndex = certsWithImages.findIndex((c) => c.title === activeCertificate.title);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + certsWithImages.length) % certsWithImages.length;
    setActiveCertificate(certsWithImages[nextIndex]);
  };

  // Display initial 4 certificates, or all 8 when expanded
  const displayedCerts = showAll ? certificationsData : certificationsData.slice(0, 4);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#18181B] dark:bg-[#18181B] text-[#F1EEEB] dark:text-[#F1EEEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Verified Certifications"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />
<div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header: Single Main Heading (28-32px, semibold) */}
        <div
          className="mb-10 sm:mb-12 text-center flex flex-col items-center"
          style={{
            transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(25px)',
          }}
        >
          <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB]">
            Certifications
          </h2>
        </div>

        {/* Compact Certifications Grid (4 initially, up to 8 when expanded) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {displayedCerts.map((cert, idx) => {
            const staggerDelay = 80 + idx * 60;
            const IconComponent = iconMap[cert.icon] || Award;

            return (
              <div
                key={cert.title}
                className="p-6 sm:p-7 rounded-[22px] bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] hover:-translate-y-1 hover:shadow-[0_12px_32px_-4px_rgba(41,37,34,0.1)] dark:hover:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.45)] transition-all duration-250 flex flex-col justify-between group"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1) translateY(0px)' : 'scale(0.96) translateY(20px)',
                }}
              >
                <div>
                  {/* Top Bar: Icon + Platform/Org + Completion Date */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] flex items-center justify-center text-[#C68B96] dark:text-[#C68B96] shadow-2xs group-hover:scale-105 transition-transform duration-250">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#C68B96] dark:text-[#C68B96] uppercase tracking-wider block">
                          {cert.issuer}
                        </span>
                        <span className="text-[11px] text-[#BDB8BC] dark:text-[#BDB8BC] font-sans">
                          {cert.issuerType || 'Platform'}
                        </span>
                      </div>
                    </div>

                    {/* Date Pill */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#242428]/80 dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] text-xs text-[#F1EEEB] dark:text-[#F1EEEB] shadow-2xs whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96]" />
                      <span className="font-semibold">{cert.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#F1EEEB] dark:text-[#F1EEEB] tracking-tight leading-snug group-hover:text-[#C68B96] dark:group-hover:text-[#C68B96] transition-colors duration-250">
                    {cert.title}
                  </h3>

                  {/* Compact Certificate Thumbnail if available */}
                  {cert.image && (
                    <div
                      className="mt-4 relative group/img cursor-pointer rounded-xl overflow-hidden border border-[#34343A] dark:border-[#34343A] bg-[#242428]/30 dark:bg-[#242428]/60 aspect-[16/9] max-h-44 flex items-center justify-center transition-all duration-300 group-hover/img:border-[#C68B96] dark:group-hover/img:border-[#C68B96] shadow-2xs"
                      onClick={() => setActiveCertificate(cert)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveCertificate(cert);
                        }
                      }}
                      aria-label={`View ${cert.title} Certificate`}
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.title} Certificate`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
                        loading="lazy"
                      />
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-[#18181B]/45 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#242428] dark:bg-[#242428] text-[#F1EEEB] dark:text-[#F1EEEB] text-xs font-semibold shadow-lg border border-[#34343A] dark:border-[#34343A]">
                          <Maximize2 className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96]" />
                          <span>View Certificate</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Details: Verified Pill & Link */}
                <div className="mt-5 pt-3.5 border-t border-[#34343A] dark:border-[#34343A] flex items-center justify-between text-xs">
                  <span className="text-[#BDB8BC] dark:text-[#BDB8BC]">
                    {cert.issuerType === 'Organization' ? 'Organization' : 'Platform'}: <strong className="font-semibold text-[#F1EEEB] dark:text-[#F1EEEB]">{cert.issuer}</strong>
                  </span>
                  
                  <div className="inline-flex items-center gap-1.5 text-[#C68B96] dark:text-[#C68B96] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Certifications Toggle Button */}
        {certificationsData.length > 4 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-hover-effect inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold tracking-[0.16em] uppercase text-[#F1EEEB] dark:text-[#F1EEEB] bg-[#242428] dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] shadow-sm transition-all duration-200 cursor-pointer"
              aria-expanded={showAll}
            >
              <span>{showAll ? 'Show Fewer Certifications' : `View All Certifications (${certificationsData.length})`}</span>
              {showAll ? <ChevronUp className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" /> : <ChevronDown className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96]" />}
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal with Zoom, Close, Prev/Next Navigation */}
      <CertificateLightbox
        cert={activeCertificate}
        certList={certsWithImages}
        onClose={() => setActiveCertificate(null)}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
