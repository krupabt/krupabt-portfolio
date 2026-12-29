import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Minimal Back-to-Top button that appears after scrolling down and returns
 * smoothly to the top of the main portfolio without reopening the welcome screen.
 */
export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 450);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-10 h-10 rounded-full bg-[#30232A]/95 hover:bg-[#392932] border border-[#513C46] hover:border-[#986B79] text-[#F2EAE5] hover:text-[#C6A18B] shadow-lg flex items-center justify-center transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A18B] ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto cursor-pointer'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
