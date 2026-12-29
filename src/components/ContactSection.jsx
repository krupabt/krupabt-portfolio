import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection() {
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
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const fallbackTimer = setTimeout(() => setIsVisible(true), 400);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 pt-16 sm:pt-20 pb-12 bg-[#171316] text-[#F2EAE5] overflow-hidden transition-colors duration-300"
      role="contentinfo"
      aria-label="Contact and Social Links"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Editorial Closing Band */}
        <div className="relative overflow-hidden p-8 sm:p-10 lg:p-12 rounded-3xl bg-[#241B20] border border-[#513C46] shadow-2xl shadow-black/35 mb-12">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#754C59]/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span
                className="text-xs font-mono uppercase tracking-[0.2em] text-[#C6A18B] block"
                style={{
                  transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 50ms',
                  opacity: isVisible ? 1 : 0,
                }}
              >
                Contact
              </span>

              <h2
                className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.05] text-[#F2EAE5] uppercase"
                style={{
                  transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 100ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 100ms',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(16px)',
                }}
              >
                LET&apos;S{' '}
                <span className="text-[#C6A18B]">CREATE</span>{' '}
                WHAT&apos;S{' '}
                <span className="underline decoration-[#754C59] decoration-4 underline-offset-8 text-[#C6A18B]">
                  NEXT.
                </span>
              </h2>

              <p
                className="text-base sm:text-lg text-[#F2EAE5]/90 font-normal leading-relaxed"
                style={{
                  transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 180ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 180ms',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(16px)',
                }}
              >
                Curious about possibilities, open to opportunities, and always ready to create something meaningful.
              </p>
            </div>

            {/* Contact & Social Channels */}
            <div
              className="flex flex-wrap items-center gap-3 lg:justify-end"
              style={{
                transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 260ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 260ms',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0px)' : 'translateY(16px)',
              }}
            >
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-hover-effect group inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-semibold text-[14px] text-[#F2EAE5] bg-[#754C59] hover:bg-[#986B79] shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="Send an email"
              >
                <Mail className="w-4 h-4 text-inherit transition-transform duration-200 group-hover:scale-105" />
                <span>Email</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect group inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#30232A] hover:bg-[#392932] border border-[#513C46] hover:border-[#986B79] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 text-[#C6A18B] transition-colors duration-200 group-hover:text-[#F2EAE5]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect group inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#30232A] hover:bg-[#392932] border border-[#513C46] hover:border-[#986B79] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 text-[#C6A18B] transition-colors duration-200 group-hover:text-[#F2EAE5]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect group inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#30232A] hover:bg-[#392932] border border-[#513C46] hover:border-[#986B79] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
                aria-label="LeetCode Profile"
              >
                <LeetcodeIcon className="w-4 h-4 text-[#C6A18B] transition-colors duration-200 group-hover:text-[#F2EAE5]" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Minimal Footer */}
        <div
          className="w-full pt-8 border-t border-[#513C46] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#BDAFB4] font-medium"
          style={{
            transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 350ms',
            opacity: isVisible ? 1 : 0,
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="font-display text-[#F2EAE5] font-semibold">{personalInfo.brandName}</span>
            <span className="text-[#513C46]">·</span>
            <span>{personalInfo.location}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-[#BDAFB4] hover:text-[#F2EAE5] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#C6A18B] p-1.5 rounded cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C6A18B] group-hover:-translate-y-1 transition-transform duration-200" />
          </button>
        </div>

      </div>
    </footer>
  );
}
