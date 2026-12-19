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
      className="relative scroll-mt-20 sm:scroll-mt-24 pt-16 sm:pt-20 pb-12 bg-[#242428] dark:bg-[#242428] text-[#F1EEEB] dark:text-[#F1EEEB] overflow-hidden transition-colors duration-300"
      role="contentinfo"
      aria-label="Contact and Social Links"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />
<div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 text-center flex flex-col items-center">
        
        {/* Primary Headline: Contact (30-36px, semibold) */}
        <h2
          className="text-[30px] sm:text-[34px] font-semibold tracking-tight leading-[1.25] text-[#F1EEEB] dark:text-[#F1EEEB] max-w-3xl text-balance mb-3"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 100ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 100ms',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(16px)',
          }}
        >
          Contact
        </h2>

        {/* Subtitle */}
        <p
          className="text-[17px] sm:text-lg text-[#BDB8BC] dark:text-[#BDB8BC] font-normal max-w-lg leading-relaxed mb-10 text-balance"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 200ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 200ms',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
          }}
        >
          Have an idea, opportunity, or question? Feel free to reach out directly.
        </p>

        {/* Unified Contact & Social Profile Channels: Email, LinkedIn, GitHub, LeetCode */}
        <div
          className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-16"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) 300ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) 300ms',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px) scale(1)' : 'translateY(20px) scale(0.97)',
          }}
        >
          {/* Email */}
          <a
            href="mailto:krupabt83@gmail.com"
            className="btn-hover-effect group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-[15px] text-[#F1EEEB] dark:text-[#18181B] bg-[#302B2D] dark:bg-[#C68B96] hover:bg-[#C68B96] dark:hover:bg-[#D9BD96] hover:text-[#F1EEEB] dark:hover:text-[#18181B] border border-[#302B2D] dark:border-[#C68B96] hover:border-[#C68B96] dark:hover:border-[#D9BD96] shadow-[0_4px_16px_rgba(41,37,34,0.14)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
            aria-label="Send an email"
          >
            <Mail className="w-4 h-4 text-inherit transition-transform duration-200 group-hover:scale-105" />
            <span>Email</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* LinkedIn */}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hover-effect group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-[15px] text-[#F1EEEB] dark:text-[#F1EEEB] hover:text-[#0A66C2] dark:hover:text-[#0A66C2] bg-[#242428] dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#0A66C2]/60 dark:hover:border-[#0A66C2]/60 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2]"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96] transition-colors duration-200 group-hover:text-[#0A66C2] group-hover:scale-105" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* GitHub */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hover-effect group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-[15px] text-[#F1EEEB] dark:text-[#F1EEEB] hover:text-[#24292E] dark:hover:text-[#F0F6FC] bg-[#242428] dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#24292E]/50 dark:hover:border-[#F0F6FC]/50 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96] transition-colors duration-200 group-hover:text-[#24292E] dark:group-hover:text-[#F0F6FC] group-hover:scale-105" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* LeetCode */}
          <a
            href={personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hover-effect group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-[15px] text-[#F1EEEB] dark:text-[#F1EEEB] hover:text-[#FFA116] dark:hover:text-[#FFA116] bg-[#242428] dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#FFA116]/60 dark:hover:border-[#FFA116]/60 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA116]"
            aria-label="LeetCode Profile"
          >
            <LeetcodeIcon className="w-4 h-4 text-[#C68B96] dark:text-[#C68B96] transition-colors duration-200 group-hover:text-[#FFA116] group-hover:scale-105" />
            <span>LeetCode</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* BOTTOM MINIMAL FOOTER */}
        <div
          className="w-full pt-8 border-t border-[#34343A] dark:border-[#34343A] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#BDB8BC] dark:text-[#BDB8BC] font-medium"
          style={{
            transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 450ms',
            opacity: isVisible ? 1 : 0,
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-[#F1EEEB] dark:text-[#F1EEEB] font-semibold">{personalInfo.brandName}</span>
            <span>·</span>
            <span>{personalInfo.location}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-[#BDB8BC] dark:text-[#BDB8BC] hover:text-[#F1EEEB] dark:hover:text-[#F1EEEB] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#C68B96] dark:focus-visible:ring-[#C68B96] p-1.5 rounded cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C68B96] dark:text-[#C68B96] group-hover:-translate-y-1 transition-transform duration-200" />
          </button>
        </div>

      </div>
    </footer>
  );
}
