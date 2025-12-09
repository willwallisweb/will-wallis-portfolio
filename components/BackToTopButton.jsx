'use client';

import { useEffect, useState } from 'react';

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const scrolled = window.scrollY;
      const maxScrollable = scrollHeight - clientHeight;
      const progress = maxScrollable > 0 ? scrolled / maxScrollable : 0;
      setIsVisible(progress > 0.5);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 inline-flex items-center gap-2 rounded-full bg-ink-500 px-5 py-3 text-sm font-semibold text-white shadow-card ring-1 ring-black/10 backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-ink-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent dark:ring-white/20"
      aria-label="Back to top"
    >
      ↑ Back to top
    </button>
  );
}
