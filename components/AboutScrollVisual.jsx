'use client';

import { useEffect, useState } from 'react';

export default function AboutScrollVisual() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = document.getElementById('about');
    if (!section) return undefined;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalTravel = rect.height + viewportHeight;
      const distance = viewportHeight - rect.top;
      const ratio = totalTravel > 0 ? distance / totalTravel : 0;
      setProgress(Math.min(1, Math.max(0, ratio)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const travelDistance = 360;
  const indicatorOffset = progress * travelDistance;

  return (
    <div className="hidden lg:block" aria-hidden="true">
      <div className="sticky top-28 flex justify-center" role="presentation">
        <div className="relative h-[30rem] w-24">
          <div className="pointer-events-none absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/60 to-transparent dark:via-white/30" />
          <div className="pointer-events-none absolute inset-y-6 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-accent/20 via-accent to-sky-300/30 blur-[1px] opacity-70" />

          <span
            aria-hidden
            className="absolute left-1/2 h-24 w-24 -translate-x-1/2 rounded-full border border-white/70 bg-gradient-to-br from-white/70 via-white/10 to-transparent shadow-card dark:border-white/20"
            style={{ top: `calc(3rem + ${indicatorOffset}px)` }}
          />
        </div>
      </div>
    </div>
  );
}
