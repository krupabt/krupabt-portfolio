import React, { useState, useEffect, useRef } from 'react';
import { Award, Calendar, CheckCircle2, Brain, Code2, TrendingUp, Terminal, Maximize2, X, Sparkles, Layers, Cpu, Network, Workflow, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ChevronDown, ChevronUp } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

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
  const totalCerts = certList.length;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8 bg-[#171316]/90 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} Certificate Preview`}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#392932] rounded-2xl border border-[#513C46] shadow-2xl overflow-hidden flex flex-col font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#513C46] bg-[#241B20]">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm sm:text-base font-bold text-[#F2EAE5] truncate">
              {cert.title}
            </h3>
            <p className="text-xs text-[#C6A18B]">
              {cert.issuer} · {cert.date} {totalCerts > 1 && `(${currentIndex + 1} of ${totalCerts})`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="p-2 rounded-xl text-[#BDAFB4] hover:text-[#F2EAE5] bg-[#30232A] hover:bg-[#392932] border border-[#513C46] transition-colors cursor-pointer"
              aria-label={isZoomed ? 'Zoom Out' : 'Zoom In'}
              title={isZoomed ? 'Zoom Out' : 'Zoom In'}
            >
              {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>

            {totalCerts > 1 && (
              <>
                <button
                  onClick={() => onNavigate(-1)}
                  className="p-2 rounded-xl text-[#BDAFB4] hover:text-[#F2EAE5] bg-[#30232A] hover:bg-[#392932] border border-[#513C46] transition-colors cursor-pointer"
                  aria-label="Previous Certificate"
                  title="Previous (Left Arrow)"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate(1)}
                  className="p-2 rounded-xl text-[#BDAFB4] hover:text-[#F2EAE5] bg-[#30232A] hover:bg-[#392932] border border-[#513C46] transition-colors cursor-pointer"
                  aria-label="Next Certificate"
                  title="Next (Right Arrow)"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#BDAFB4] hover:text-[#F2EAE5] hover:bg-[#171316] transition-colors cursor-pointer"
              aria-label="Close Certificate Preview"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          className={`flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center bg-[#171316] ${
            isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <img
            src={cert.image}
            alt={cert.title}
            className={`transition-transform duration-300 ease-out rounded-xl shadow-xl border border-[#513C46] ${
              isZoomed
                ? 'scale-150 origin-center max-w-none'
                : 'max-w-full max-h-[74vh] object-contain'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default function CertificationsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [showAll, setShowAll] = useState(false);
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

  const certsWithImages = certificationsData.filter((c) => Boolean(c.image));

  const handleNavigate = (direction) => {
    if (!activeCertificate) return;
    const currentIndex = certsWithImages.findIndex((c) => c.title === activeCertificate.title);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + certsWithImages.length) % certsWithImages.length;
    setActiveCertificate(certsWithImages[nextIndex]);
  };

  const displayedCerts = showAll ? certificationsData : certificationsData.slice(0, 4);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#171316] text-[#F2EAE5] overflow-hidden transition-colors duration-300 border-b border-[#513C46]"
      role="region"
      aria-label="Verified Certifications"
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
            Credentials
          </span>
          <h2 className="font-display text-[32px] sm:text-[38px] font-bold tracking-tight text-[#F2EAE5]">
            Certifications
          </h2>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {displayedCerts.map((cert, idx) => {
            const staggerDelay = 80 + idx * 55;
            const IconComponent = iconMap[cert.icon] || Award;

            return (
              <div
                key={cert.title}
                className="p-6 sm:p-7 rounded-2xl bg-[#30232A] border border-[#513C46] hover:border-[#986B79] card-hover-subtle transition-all duration-250 flex flex-col justify-between group"
                style={{
                  transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1) translateY(0px)' : 'scale(0.97) translateY(18px)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#171316] border border-[#513C46] flex items-center justify-center text-[#C6A18B] group-hover:scale-105 transition-transform duration-250">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-[#C6A18B] uppercase tracking-wider block">
                          {cert.issuer}
                        </span>
                        <span className="text-[11px] text-[#BDAFB4]">
                          {cert.issuerType || 'Platform'}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171316] border border-[#513C46] text-xs text-[#F2EAE5] whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-[#C6A18B]" />
                      <span className="font-medium">{cert.date}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2EAE5] tracking-tight leading-snug group-hover:text-[#C6A18B] transition-colors duration-250">
                    {cert.title}
                  </h3>

                  {cert.image && (
                    <div
                      className="mt-4 relative group/img cursor-pointer rounded-xl overflow-hidden border border-[#513C46] bg-[#171316] aspect-[16/9] max-h-44 flex items-center justify-center transition-all duration-300 group-hover/img:border-[#C6A18B]"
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
                      <div className="absolute inset-0 bg-[#171316]/60 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171316] text-[#F2EAE5] text-xs font-semibold shadow-lg border border-[#C6A18B]/50">
                          <Maximize2 className="w-3.5 h-3.5 text-[#C6A18B]" />
                          <span>View Certificate</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#513C46] flex items-center justify-between text-xs">
                  <span className="text-[#BDAFB4]">
                    {cert.issuerType === 'Organization' ? 'Organization' : 'Platform'}: <strong className="font-semibold text-[#F2EAE5]">{cert.issuer}</strong>
                  </span>
                  
                  <div className="inline-flex items-center gap-1.5 text-[#C6A18B] font-semibold">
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
              className="btn-hover-effect inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase text-[#F2EAE5] bg-[#754C59] hover:bg-[#986B79] border border-[#513C46] hover:border-[#C6A18B] shadow-sm transition-all duration-200 active:scale-[0.98] cursor-pointer"
              aria-expanded={showAll}
            >
              <span>{showAll ? 'Show Fewer Certifications' : `View All Certifications (${certificationsData.length})`}</span>
              {showAll ? <ChevronUp className="w-4 h-4 text-[#C6A18B]" /> : <ChevronDown className="w-4 h-4 text-[#C6A18B]" />}
            </button>
          </div>
        )}

      </div>

      <CertificateLightbox
        cert={activeCertificate}
        certList={certsWithImages}
        onClose={() => setActiveCertificate(null)}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
