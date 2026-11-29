import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [cursorType, setCursorType] = useState('default'); // 'default' | 'hover' | 'project' | 'hidden'
  const [isVisible, setIsVisible] = useState(false);

  // Position refs for smooth 60/120fps animation
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rafId = useRef(null);

  useEffect(() => {
    // 1. Device and preference checks: Touch devices & reduced motion must disable custom cursor
    if (typeof window === 'undefined') return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReducedMotion) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);

    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisible) setIsVisible(true);

      // Instantly position the center dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      // Check hovered element
      const target = e.target;
      if (!target) return;

      // Project screenshot or card with data-cursor="view-project"
      if (target.closest('[data-cursor="view-project"]')) {
        setCursorType('project');
        return;
      }

      // Readable text elements: fade cursor out to preserve natural text selection
      if (target.closest('p, input, textarea, [contenteditable="true"]')) {
        setCursorType('text');
        return;
      }

      // Clickable / Interactive elements
      if (target.closest('a, button, [role="button"], input[type="submit"], .clickable')) {
        setCursorType('hover');
        return;
      }

      setCursorType('default');
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    // Smooth trailing animation loop for the outer ring using lerp
    const render = () => {
      const ease = 0.2;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      rafId.current = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    rafId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isVisible]);

  // Magnetic button attraction effect for [data-magnetic="true"]
  useEffect(() => {
    if (!isEnabled) return;

    const magneticElements = document.querySelectorAll('[data-magnetic="true"]');
    const cleanups = [];

    magneticElements.forEach((el) => {
      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.18;
        const deltaY = (e.clientY - centerY) * 0.18;
        el.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;
      };

      const onLeave = () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);

      cleanups.push(() => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => {
      cleanups.forEach((c) => c());
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  const isText = cursorType === 'text';
  const isHover = cursorType === 'hover';
  const isProject = cursorType === 'project';

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-300 ${
        isVisible && !isText ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 rounded-full pointer-events-none transition-all duration-150 ${
          isProject
            ? 'w-2 h-2 -ml-1 -mt-1 bg-white opacity-0'
            : isHover
            ? 'w-2 h-2 -ml-1 -mt-1 bg-[#A8875A] dark:bg-[#C4A67B]'
            : 'w-1.5 h-1.5 bg-[#A8875A] dark:bg-[#C4A67B]'
        }`}
        style={{ willChange: 'transform' }}
      />

      {/* Fluid Trailing Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none flex items-center justify-center transition-[width,height,margin,border-color,background-color] duration-250 ease-out border ${
          isProject
            ? 'w-24 h-24 -ml-12 -mt-12 bg-[#292522]/90 dark:bg-[#FFFCF7]/90 text-[#F7F3ED] dark:text-[#141210] border-[#A8875A] dark:border-[#C4A67B] backdrop-blur-xs shadow-xl'
            : isHover
            ? 'w-12 h-12 -ml-6 -mt-6 border-[#A8875A] dark:border-[#C4A67B] bg-[#A8875A]/10 dark:bg-[#C4A67B]/10'
            : 'w-8 h-8 -ml-4 -mt-4 border-[#A8875A]/50 dark:border-[#C4A67B]/50 bg-transparent'
        }`}
        style={{ willChange: 'transform' }}
      >
        {isProject && (
          <span className="font-inter text-[11px] font-semibold tracking-wider uppercase text-center px-2 select-none">
            View Project
          </span>
        )}
      </div>
    </div>
  );
}
