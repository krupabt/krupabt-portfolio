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
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-[#292522]/95 dark:bg-[#0E0C0B]/95 backdrop-blur-xl transition-all duration-300 select-none"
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
          <span className="text-xs font-serif font-bold text-[#DED3C5] px-3 py-1.5 rounded-full bg-[#FFFCF7]/10 border border-[#DED3C5]/20">
            {currentIndex + 1} / {certList.length}
          </span>
        )}

        <button
          onClick={() => setIsZoomed((prev) => !prev)}
          className="p-2.5 sm:p-3 rounded-full bg-[#FFFCF7]/10 hover:bg-[#FFFCF7]/20 text-[#F7F3ED] border border-[#DED3C5]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A8875A] cursor-pointer"
          aria-label={isZoomed ? "Zoom Out" : "Zoom In"}
          title={isZoomed ? "Zoom Out" : "Zoom In"}
        >
          {isZoomed ? <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" /> : <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />}
        </button>

        <button
          onClick={onClose}
          className="p-2.5 sm:p-3 rounded-full bg-[#FFFCF7]/10 hover:bg-[#FFFCF7]/20 text-[#F7F3ED] border border-[#DED3C5]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A8875A] cursor-pointer"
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
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3.5 rounded-full bg-[#FFFCF7]/10 hover:bg-[#FFFCF7]/25 text-[#F7F3ED] border border-[#DED3C5]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A8875A] cursor-pointer"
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
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3.5 rounded-full bg-[#FFFCF7]/10 hover:bg-[#FFFCF7]/25 text-[#F7F3ED] border border-[#DED3C5]/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A8875A] cursor-pointer"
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
          className={`relative rounded-xl overflow-hidden border border-[#DED3C5]/30 shadow-2xl bg-[#1C1917] transition-transform duration-300 ${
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
          <h4 className="text-base sm:text-lg font-bold text-[#F7F3ED] tracking-tight">
            {cert.title}
          </h4>
          <p className="text-xs sm:text-sm text-[#DED3C5] font-normal mt-0.5">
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
      className="relative scroll-mt-20 sm:scroll-mt-24 py-24 sm:py-32 lg:py-36 bg-[#F7F3ED] dark:bg-[#141210] text-[#292522] dark:text-[#F5EFEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Verified Certifications"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Atmospheric light sources */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[170px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(168, 135, 90, 0.08) 0%, rgba(237, 228, 216, 0.40) 50%, transparent 80%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[480px] h-[480px] rounded-full blur-[160px] pointer-events-none dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(196, 166, 123, 0.06) 0%, rgba(247, 243, 237, 0.45) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Section Header */}
        <div
          className="mb-14 sm:mb-16 text-center flex flex-col items-center"
          style={{
            transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(25px)',
          }}
        >
          <div className="inline-flex items-center gap-2.5 mb-4 px-3.5 py-1.5 rounded-full bg-[#EDE4D8] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8875A] dark:bg-[#C4A67B] animate-pulse" />
            <span className="text-xs font-serif tracking-[0.22em] uppercase text-[#A8875A] dark:text-[#C4A67B] font-bold">
              CREDENTIALS & VALIDATIONS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-[#292522] dark:text-[#F5EFEB]">
            CERTIFICATIONS.
          </h2>
          <p className="mt-4 text-[#5F5750] dark:text-[#D1C8C0] text-base sm:text-lg font-normal max-w-xl leading-relaxed text-center">
            Completed technical programs and practical job simulations through recognized institutions.
          </p>
        </div>

        {/* Compact Certifications Grid (4 initially, up to 8 when expanded) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {displayedCerts.map((cert, idx) => {
            const staggerDelay = 80 + idx * 60;
            const IconComponent = iconMap[cert.icon] || Award;

            return (
              <div
                key={cert.title}
                className="p-6 sm:p-7 rounded-[22px] bg-[#FFFCF7] dark:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] hover:-translate-y-1 hover:shadow-[0_12px_32px_-4px_rgba(41,37,34,0.1)] dark:hover:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.45)] transition-all duration-250 flex flex-col justify-between group"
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
                      <div className="w-9 h-9 rounded-xl bg-[#EDE4D8] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] flex items-center justify-center text-[#A8875A] dark:text-[#C4A67B] shadow-2xs group-hover:scale-105 transition-transform duration-250">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-serif font-bold text-[#A8875A] dark:text-[#C4A67B] uppercase tracking-wider block">
                          {cert.issuer}
                        </span>
                        <span className="text-[11px] text-[#7D736A] dark:text-[#9E9389] font-sans">
                          {cert.issuerType || 'Platform'}
                        </span>
                      </div>
                    </div>

                    {/* Date Pill */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE4D8]/80 dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] text-xs font-serif text-[#292522] dark:text-[#F5EFEB] shadow-2xs whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                      <span className="font-semibold">{cert.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#292522] dark:text-[#F5EFEB] tracking-tight leading-snug group-hover:text-[#A8875A] dark:group-hover:text-[#C4A67B] transition-colors duration-250">
                    {cert.title}
                  </h3>

                  {/* Compact Certificate Thumbnail if available */}
                  {cert.image && (
                    <div
                      className="mt-4 relative group/img cursor-pointer rounded-xl overflow-hidden border border-[#DED3C5] dark:border-[#38332E] bg-[#EDE4D8]/30 dark:bg-[#1C1917]/60 aspect-[16/9] max-h-44 flex items-center justify-center transition-all duration-300 group-hover/img:border-[#A8875A] dark:group-hover/img:border-[#C4A67B] shadow-2xs"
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
                      <div className="absolute inset-0 bg-[#292522]/35 dark:bg-[#141210]/45 backdrop-blur-[2px] opacity-0 group-hover/img:opacity-100 transition-opacity duration-250 flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFCF7] dark:bg-[#24201D] text-[#292522] dark:text-[#F5EFEB] text-xs font-serif font-semibold shadow-lg border border-[#DED3C5] dark:border-[#38332E]">
                          <Maximize2 className="w-3.5 h-3.5 text-[#A8875A] dark:text-[#C4A67B]" />
                          <span>View Certificate</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Details: Verified Pill & Link */}
                <div className="mt-5 pt-3.5 border-t border-[#DED3C5] dark:border-[#38332E] flex items-center justify-between text-xs font-serif">
                  <span className="text-[#7D736A] dark:text-[#9E9389]">
                    {cert.issuerType === 'Organization' ? 'Organization' : 'Platform'}: <strong className="font-semibold text-[#292522] dark:text-[#F5EFEB]">{cert.issuer}</strong>
                  </span>
                  
                  <div className="inline-flex items-center gap-1.5 text-[#A8875A] dark:text-[#C4A67B] font-medium">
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
              className="btn-hover-effect inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-serif font-bold tracking-[0.16em] uppercase text-[#292522] dark:text-[#F5EFEB] bg-[#FFFCF7] dark:bg-[#24201D] hover:bg-[#EDE4D8] dark:hover:bg-[#2D2824] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] shadow-sm transition-all duration-200 cursor-pointer"
              aria-expanded={showAll}
            >
              <span>{showAll ? 'Show Fewer Certifications' : `View All Certifications (${certificationsData.length})`}</span>
              {showAll ? <ChevronUp className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" /> : <ChevronDown className="w-4 h-4 text-[#A8875A] dark:text-[#C4A67B]" />}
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
