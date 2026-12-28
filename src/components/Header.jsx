import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const [activeSection, setActiveSection] = useState('about');
  const location = useLocation();
  const dropdownTimeoutRef = useRef(null);

  const navItems = [
    {
      label: 'About',
      targetId: 'about',
      sectionIds: ['about'],
    },
    {
      label: 'Skills',
      targetId: 'skills',
      sectionIds: ['skills'],
    },
    {
      label: 'Experience',
      targetId: 'experience',
      sectionIds: ['experience'],
    },
    {
      label: 'Work',
      targetId: 'projects',
      sectionIds: ['projects', 'open-source'],
      subItems: [
        { label: 'Projects', targetId: 'projects' },
        { label: 'Open Source', targetId: 'open-source' },
      ],
    },
    {
      label: 'Education',
      targetId: 'education',
      sectionIds: ['education'],
    },
    {
      label: 'Credentials',
      targetId: 'certifications',
      sectionIds: ['certifications'],
    },
    {
      label: 'Contact',
      targetId: 'contact',
      sectionIds: ['contact'],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 120) {
        setActiveSection('about');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const observerOptions = {
      root: null,
      rootMargin: '-22% 0px -58% 0px',
      threshold: 0,
    };

    const targetSections = [
      'about',
      'skills',
      'experience',
      'projects',
      'open-source',
      'education',
      'certifications',
      'contact',
    ];

    const sectionElements = targetSections
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      sectionElements.forEach((el) => observer.unobserve(el));
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (e, targetId) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    setOpenDropdown(null);

    if (location.pathname !== '/') {
      window.location.href = `/#${targetId}`;
      return;
    }

    const hashTarget = `#${targetId}`;
    if (window.location.hash !== hashTarget) {
      window.history.pushState({ section: targetId, entered: true }, '', hashTarget);
    }

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const elem = document.getElementById(targetId);
      if (elem) {
        const headerOffset = 76;
        const elemPosition = elem.getBoundingClientRect().top;
        const offsetPosition = elemPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth',
        });
      }
    }
  };

  const handleMouseEnter = (label) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const toggleMobileSubmenu = (label) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out font-sans ${
        scrolled
          ? 'py-3 sm:py-3.5 bg-[#171316]/95 backdrop-blur-md border-b border-[#513C46] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]'
          : 'py-3.5 sm:py-4 bg-[#171316]/90 backdrop-blur-md border-b border-[#513C46]/70'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        
        {/* Left: Krupa B T Personal Identity (No Logo) */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          className="group flex items-center tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B] rounded-lg py-1 pr-2 flex-shrink-0"
          aria-label="Krupa B T Portfolio Home"
        >
          <span className="font-display text-base sm:text-[18px] font-bold tracking-[-0.02em] text-[#F2EAE5] group-hover:text-[#C6A18B] transition-colors duration-200">
            Krupa B T
          </span>
        </a>

        {/* Center/Right: Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          <nav className="flex items-center gap-5 xl:gap-6" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isItemActive = item.sectionIds.includes(activeSection);
              const hasSubmenu = Boolean(item.subItems && item.subItems.length > 0);
              const isDropdownOpen = openDropdown === item.label;

              return (
                <div
                  key={item.label}
                  className="relative group/nav"
                  onMouseEnter={() => hasSubmenu && handleMouseEnter(item.label)}
                  onMouseLeave={() => hasSubmenu && handleMouseLeave()}
                >
                  <a
                    href={`#${item.targetId}`}
                    onClick={(e) => scrollToSection(e, item.targetId)}
                    className={`inline-flex items-center gap-1 text-[14px] font-medium tracking-normal py-1.5 transition-all duration-200 relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B] rounded ${
                      isItemActive
                        ? 'text-[#F2EAE5] font-semibold'
                        : 'text-[#BDAFB4] hover:text-[#F2EAE5]'
                    }`}
                    aria-haspopup={hasSubmenu ? 'true' : undefined}
                    aria-expanded={hasSubmenu ? isDropdownOpen : undefined}
                  >
                    <span>{item.label}</span>
                    {hasSubmenu && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#BDAFB4] transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-[#C6A18B]' : ''
                        }`}
                      />
                    )}
                    {/* Animated Underline */}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#C6A18B] transition-all duration-250 ease-out ${
                        isItemActive
                          ? 'w-full opacity-100'
                          : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                      }`}
                    />
                  </a>

                  {/* Dropdown Menu */}
                  {hasSubmenu && isDropdownOpen && (
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-[#3A2932] border border-[#513C46] rounded-xl shadow-xl py-1.5 px-1.5 min-w-[165px]">
                        {item.subItems.map((sub) => {
                          const isSubActive = activeSection === sub.targetId;
                          return (
                            <a
                              key={sub.label}
                              href={`#${sub.targetId}`}
                              onClick={(e) => scrollToSection(e, sub.targetId)}
                              className={`block px-3.5 py-2 text-[13px] rounded-lg transition-colors duration-150 ${
                                isSubActive
                                  ? 'text-[#171316] font-semibold bg-[#C6A18B]'
                                  : 'text-[#BDAFB4] hover:text-[#F2EAE5] hover:bg-[#302027]'
                              }`}
                            >
                              {sub.label}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="w-[1px] h-4 bg-[#513C46]" />

          {/* Social Icons */}
          <div className="flex items-center gap-1">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover-effect text-[#BDAFB4] hover:text-[#F2EAE5] hover:bg-[#3A2932] border border-transparent hover:border-[#513C46] p-1.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover-effect text-[#BDAFB4] hover:text-[#F2EAE5] hover:bg-[#3A2932] border border-transparent hover:border-[#513C46] p-1.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover-effect text-[#BDAFB4] hover:text-[#F2EAE5] hover:bg-[#3A2932] border border-transparent hover:border-[#513C46] p-1.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
              title="LeetCode Profile"
              aria-label="LeetCode Profile"
            >
              <LeetcodeIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Mobile Header Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn-hover-effect p-2.5 rounded-xl text-[#F2EAE5] hover:text-[#C6A18B] hover:bg-[#3A2932] border border-transparent hover:border-[#513C46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B]"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#171316] border-b border-[#513C46] px-6 sm:px-10 py-6 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col gap-2 max-w-sm mx-auto">
            {navItems.map((item) => {
              const isItemActive = item.sectionIds.includes(activeSection);
              const hasSubmenu = Boolean(item.subItems && item.subItems.length > 0);
              const isExpanded = mobileExpanded[item.label];

              return (
                <div key={item.label} className="border-b border-[#513C46] last:border-b-0 pb-1">
                  <div className="flex items-center justify-between">
                    <a
                      href={`#${item.targetId}`}
                      onClick={(e) => scrollToSection(e, item.targetId)}
                      className={`text-sm font-medium py-2.5 transition-colors duration-150 flex-1 ${
                        isItemActive
                          ? 'text-[#C6A18B] font-semibold'
                          : 'text-[#F2EAE5]'
                      }`}
                    >
                      {item.label}
                    </a>
                    {hasSubmenu && (
                      <button
                        onClick={() => toggleMobileSubmenu(item.label)}
                        className="p-2 text-[#BDAFB4] hover:text-[#F2EAE5]"
                        aria-label={`Toggle ${item.label} submenu`}
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>

                  {hasSubmenu && isExpanded && (
                    <div className="pl-3 pb-2 space-y-1">
                      {item.subItems.map((sub) => (
                        <a
                          key={sub.label}
                          href={`#${sub.targetId}`}
                          onClick={(e) => scrollToSection(e, sub.targetId)}
                          className={`block py-1.5 text-xs transition-colors duration-150 ${
                            activeSection === sub.targetId
                              ? 'text-[#C6A18B] font-semibold'
                              : 'text-[#BDAFB4] hover:text-[#F2EAE5]'
                          }`}
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Mobile Social Links */}
            <div className="pt-4 mt-2 border-t border-[#513C46] flex items-center justify-between px-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect flex items-center gap-2 text-xs text-[#BDAFB4] hover:text-[#C6A18B] p-1.5 rounded-lg"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect flex items-center gap-2 text-xs text-[#BDAFB4] hover:text-[#C6A18B] p-1.5 rounded-lg"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect flex items-center gap-2 text-xs text-[#BDAFB4] hover:text-[#C6A18B] p-1.5 rounded-lg"
              >
                <LeetcodeIcon className="w-4 h-4" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
