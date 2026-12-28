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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 p-8 sm:p-10 rounded-3xl bg-[#302027] border border-[#513C46] mb-12">
          <div className="space-y-3 max-w-xl">
            <span
              className="text-xs font-mono uppercase tracking-[0.2em] text-[#C6A18B] block"
              style={{
                transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 50ms',
                opacity: isVisible ? 1 : 0,
              }}
            >
              07 / Contact
            </span>

            <h2
              className="font-display text-[36px] sm:text-[44px] font-bold tracking-tight leading-[1.1] text-[#F2EAE5]"
              style={{
                transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 100ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 100ms',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0px)' : 'translateY(16px)',
              }}
            >
              Let&apos;s <span className="text-[#C6A18B]">Connect</span>
            </h2>

            <p
              className="text-base sm:text-lg text-[#BDAFB4] font-normal leading-relaxed"
              style={{
                transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 180ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 180ms',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0px)' : 'translateY(16px)',
              }}
            >
              Have an idea, opportunity, or question? Feel free to reach out directly.
            </p>
          </div>

          {/* Contact & Social Channels */}
          <div
            className="flex flex-wrap items-center gap-3"
            style={{
              transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 240ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 240ms',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0px)' : 'translateY(16px)',
            }}
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-hover-effect group inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-semibold text-[14px] text-[#F2EAE5] bg-[#754C59] hover:bg-[#C6A18B] hover:text-[#171316] shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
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
              className="btn-hover-effect group inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#3A2932] hover:bg-[#754C59]/40 border border-[#513C46] hover:border-[#C6A18B] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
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
              className="btn-hover-effect group inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#3A2932] hover:bg-[#754C59]/40 border border-[#513C46] hover:border-[#C6A18B] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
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
              className="btn-hover-effect group inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium text-[14px] text-[#F2EAE5] bg-[#3A2932] hover:bg-[#754C59]/40 border border-[#513C46] hover:border-[#C6A18B] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
              aria-label="LeetCode Profile"
            >
              <LeetcodeIcon className="w-4 h-4 text-[#C6A18B] transition-colors duration-200 group-hover:text-[#F2EAE5]" />
              <span>LeetCode</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Closing Statement Quote */}
        <div
          className="py-10 sm:py-14 px-4 text-center max-w-3xl mx-auto"
          style={{
            transition: 'opacity 850ms cubic-bezier(0.22, 1, 0.36, 1) 280ms, transform 850ms cubic-bezier(0.22, 1, 0.36, 1) 280ms',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(14px)',
          }}
        >
          <div className="w-12 h-0.5 bg-[#754C59] mx-auto mb-6 rounded-full" aria-hidden="true" />
          <blockquote className="font-display text-xl sm:text-2xl lg:text-[26px] font-medium leading-relaxed tracking-tight text-[#F2EAE5]">
            &ldquo;Curious about{' '}
            <span className="text-[#C6A18B] font-semibold">possibilities</span>, open to{' '}
            <span className="text-[#C6A18B] font-semibold">opportunities</span>, and always ready to{' '}
            <span className="underline decoration-[#754C59] decoration-2 underline-offset-4 text-[#C6A18B] font-semibold">
              create something meaningful..
            </span>
            &rdquo;
          </blockquote>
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
