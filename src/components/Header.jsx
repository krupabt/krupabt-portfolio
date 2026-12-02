import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const dropdownTimeoutRef = useRef(null);

  const navItems = [
    {
      label: 'About',
      targetId: 'about',
      sectionIds: ['about'],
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
      label: 'Journey',
      targetId: 'experience',
      sectionIds: ['experience', 'skills', 'education'],
      subItems: [
        { label: 'Experience & Resume', targetId: 'experience' },
        { label: 'Technical Skills', targetId: 'skills' },
        { label: 'Education', targetId: 'education' },
      ],
    },
    {
      label: 'Credentials',
      targetId: 'certifications',
      sectionIds: ['certifications'],
      subItems: [
        { label: 'Certifications', targetId: 'certifications' },
        { label: 'Training', targetId: 'experience' },
      ],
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
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver to highlight active section
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const targetSections = [
      'about',
      'projects',
      'open-source',
      'experience',
      'skills',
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
          ? 'py-3 sm:py-3.5 bg-[#F7F3ED]/95 dark:bg-[#141210]/95 backdrop-blur-md border-b border-[#DED3C5] dark:border-[#38332E] shadow-[0_4px_20px_-4px_rgba(41,37,34,0.06)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]'
          : 'py-4 sm:py-4.5 bg-[#F7F3ED]/90 dark:bg-[#141210]/90 backdrop-blur-md border-b border-[#DED3C5]/40 dark:border-[#38332E]/40'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between">
        
        {/* Left: Brand Full Name (Krupa B T) */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          className="group flex items-center tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A] dark:focus-visible:ring-[#C4A67B] rounded-lg py-1 pr-2 flex-shrink-0"
          aria-label="Krupa B T Portfolio Home"
        >
          <span className="text-base sm:text-[17px] font-semibold text-[#292522] dark:text-[#F5EFEB] group-hover:text-[#A8875A] dark:group-hover:text-[#C4A67B] transition-colors duration-200">
            Krupa B T
          </span>
        </a>

        {/* Center/Right: Compact 5-item Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <nav className="flex items-center gap-6 xl:gap-7" aria-label="Main Navigation">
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
                    className={`inline-flex items-center gap-1 text-[15px] font-medium tracking-normal py-1.5 transition-all duration-200 relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A] dark:focus-visible:ring-[#C4A67B] rounded ${
                      isItemActive
                        ? 'text-[#292522] dark:text-[#F5EFEB] font-semibold'
                        : 'text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#292522] dark:hover:text-[#F5EFEB]'
                    }`}
                    aria-haspopup={hasSubmenu ? 'true' : undefined}
                    aria-expanded={hasSubmenu ? isDropdownOpen : undefined}
                  >
                    <span>{item.label}</span>
                    {hasSubmenu && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#7D736A] dark:text-[#9E9389] transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-[#A8875A] dark:text-[#C4A67B]' : ''
                        }`}
                      />
                    )}
                    {/* Animated Underline */}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#A8875A] dark:bg-[#C4A67B] transition-all duration-250 ease-out ${
                        isItemActive
                          ? 'w-full opacity-100'
                          : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                      }`}
                    />
                  </a>

                  {/* Dropdown Menu for Subsections */}
                  {hasSubmenu && isDropdownOpen && (
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-[#FFFCF7] dark:bg-[#1C1917] border border-[#DED3C5] dark:border-[#38332E] rounded-xl shadow-[0_10px_30px_rgba(41,37,34,0.1)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-1.5 px-1 min-w-[170px]">
                        {item.subItems.map((sub) => {
                          const isSubActive = activeSection === sub.targetId;
                          return (
                            <a
                              key={sub.label}
                              href={`#${sub.targetId}`}
                              onClick={(e) => scrollToSection(e, sub.targetId)}
                              className={`block px-3.5 py-2 text-[13px] rounded-lg transition-colors duration-150 ${
                                isSubActive
                                  ? 'text-[#A8875A] dark:text-[#C4A67B] font-semibold bg-[#EDE4D8]/50 dark:bg-[#25211D]'
                                  : 'text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#292522] dark:hover:text-[#F5EFEB] hover:bg-[#EDE4D8]/40 dark:hover:bg-[#25211D]/60'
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

          <div className="w-[1px] h-4 bg-[#DED3C5] dark:bg-[#38332E]" />

          {/* Social Icons */}
          <div className="flex items-center gap-1">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover-effect text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#24292E] dark:hover:text-[#F0F6FC] hover:bg-[#EDE4D8]/60 dark:hover:bg-[#24201D] border border-transparent hover:border-[#DED3C5] dark:border-[#38332E] p-1.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A] dark:focus-visible:ring-[#C4A67B]"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover-effect text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#0A66C2] dark:hover:text-[#0A66C2] hover:bg-[#EDE4D8]/60 dark:hover:bg-[#24201D] border border-transparent hover:border-[#DED3C5] dark:border-[#38332E] p-1.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A] dark:focus-visible:ring-[#C4A67B]"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover-effect text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#FFA116] dark:hover:text-[#FFA116] hover:bg-[#EDE4D8]/60 dark:hover:bg-[#24201D] border border-transparent hover:border-[#DED3C5] dark:border-[#38332E] p-1.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A] dark:focus-visible:ring-[#C4A67B]"
              title="LeetCode Profile"
              aria-label="LeetCode Profile"
            >
              <LeetcodeIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-[1px] h-4 bg-[#DED3C5] dark:bg-[#38332E]" />

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="btn-hover-effect group p-2 text-[#5F5750] hover:text-[#292522] dark:text-[#D1C8C0] dark:hover:text-[#F5EFEB] hover:bg-[#EDE4D8]/70 dark:hover:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] rounded-xl cursor-pointer flex items-center justify-center shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#C4A67B] transition-transform duration-250 group-hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-[#A8875A] transition-transform duration-250 group-hover:-rotate-12" />
            )}
          </button>
        </div>

        {/* Mobile Header Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="btn-hover-effect p-2 text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#292522] dark:hover:text-[#F5EFEB] hover:bg-[#EDE4D8]/60 dark:hover:bg-[#24201D] border border-[#DED3C5] dark:border-[#38332E] hover:border-[#A8875A] dark:hover:border-[#C4A67B] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun className="w-4 h-4 text-[#C4A67B]" /> : <Moon className="w-4 h-4 text-[#A8875A]" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn-hover-effect p-2.5 rounded-xl text-[#292522] dark:text-[#F5EFEB] hover:text-[#A8875A] dark:hover:text-[#C4A67B] hover:bg-[#EDE4D8]/60 dark:hover:bg-[#24201D] border border-transparent hover:border-[#DED3C5] dark:border-[#38332E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8875A]"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFCF7]/98 dark:bg-[#1C1917]/98 backdrop-blur-xl border-b border-[#DED3C5] dark:border-[#38332E] px-6 sm:px-10 py-6 shadow-xl animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col gap-2 max-w-sm mx-auto">
            {navItems.map((item) => {
              const isItemActive = item.sectionIds.includes(activeSection);
              const hasSubmenu = Boolean(item.subItems && item.subItems.length > 0);
              const isExpanded = mobileExpanded[item.label];

              return (
                <div key={item.label} className="border-b border-[#DED3C5]/40 dark:border-[#38332E]/40 last:border-b-0 pb-1">
                  <div className="flex items-center justify-between">
                    <a
                      href={`#${item.targetId}`}
                      onClick={(e) => scrollToSection(e, item.targetId)}
                      className={`text-sm font-medium py-2.5 transition-colors duration-150 flex-1 ${
                        isItemActive
                          ? 'text-[#A8875A] dark:text-[#C4A67B] font-semibold'
                          : 'text-[#292522] dark:text-[#F5EFEB]'
                      }`}
                    >
                      {item.label}
                    </a>
                    {hasSubmenu && (
                      <button
                        onClick={() => toggleMobileSubmenu(item.label)}
                        className="p-2 text-[#7D736A] dark:text-[#9E9389] hover:text-[#292522] dark:hover:text-[#F5EFEB]"
                        aria-label={`Toggle ${item.label} submenu`}
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>

                  {/* Mobile Submenu items */}
                  {hasSubmenu && isExpanded && (
                    <div className="pl-3 pb-2 space-y-1">
                      {item.subItems.map((sub) => (
                        <a
                          key={sub.label}
                          href={`#${sub.targetId}`}
                          onClick={(e) => scrollToSection(e, sub.targetId)}
                          className={`block py-1.5 text-xs transition-colors duration-150 ${
                            activeSection === sub.targetId
                              ? 'text-[#A8875A] dark:text-[#C4A67B] font-semibold'
                              : 'text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#292522] dark:hover:text-[#F5EFEB]'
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
            <div className="pt-4 mt-2 border-t border-[#DED3C5] dark:border-[#38332E] flex items-center justify-between px-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect flex items-center gap-2 text-xs text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#A8875A] dark:hover:text-[#C4A67B] p-1.5 rounded-lg"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect flex items-center gap-2 text-xs text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#A8875A] dark:hover:text-[#C4A67B] p-1.5 rounded-lg"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover-effect flex items-center gap-2 text-xs text-[#5F5750] dark:text-[#D1C8C0] hover:text-[#A8875A] dark:hover:text-[#C4A67B] p-1.5 rounded-lg"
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
