import React, { useEffect, useRef, useState } from 'react';

/**
 * Minimal, GPU-composited custom cursor with dusty rose outer ring
 * and automatic fallback on touch devices, reduced-motion, or slow frames.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHoveringInteractive = false;
    let isTextTarget = false;
    let rafId = null;
    let lastFrameTime = performance.now();
    let slowFrames = 0;

    const interactiveSelector = 'a, button, [role="button"], [data-cursor="view-project"], summary';
    const textSelector = 'input, textarea, select, [contenteditable="true"], p, h1, h2, h3, h4, h5, h6, li';

    const updateVisibility = () => {
      if (!dotRef.current || !ringRef.current) return;
      const show = isVisible && !isTextTarget;
      dotRef.current.style.opacity = show ? '1' : '0';
      ringRef.current.style.opacity = show ? '1' : '0';
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
      }

      const target = e.target;
      if (target && target.closest) {
        const interactive = Boolean(target.closest(interactiveSelector));
        const textEl = !interactive && Boolean(target.closest(textSelector));
        isHoveringInteractive = interactive;
        isTextTarget = textEl;
      } else {
        isHoveringInteractive = false;
        isTextTarget = false;
      }

      document.documentElement.classList.toggle('custom-cursor-text', isTextTarget);
      updateVisibility();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      updateVisibility();
    };

    const render = (now) => {
      const delta = now - lastFrameTime;
      lastFrameTime = now;

      if (delta > 50) {
        slowFrames += 1;
        if (slowFrames >= 6) {
          document.documentElement.classList.remove('custom-cursor-active', 'custom-cursor-text');
          setEnabled(false);
          return;
        }
      } else {
        slowFrames = 0;
      }

      ringX += (mouseX - ringX) * 0.24;
      ringY += (mouseY - ringY) * 0.24;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        const scale = isHoveringInteractive ? 1.45 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = isHoveringInteractive ? '#D9BD96' : '#C68B96';
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.classList.remove('custom-cursor-active', 'custom-cursor-text');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-7 h-7 rounded-full border-[1.5px] border-[#C68B96] pointer-events-none z-[120] opacity-0 transition-[opacity,border-color] duration-150 ease-out will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F1EEEB] ring-1 ring-[#18181B]/60 pointer-events-none z-[120] opacity-0 transition-opacity duration-150 ease-out will-change-transform"
      />
    </>
  );
}
