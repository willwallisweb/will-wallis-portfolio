'use client';

import { useEffect } from 'react';
import MediaCard from './MediaCard';

export default function CategoryModal({ category, onClose, onOpenItem }) {
  useEffect(() => {
    if (!category) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink-700/90 backdrop-blur-sm p-4 py-10 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={category.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-3xl bg-white dark:bg-neutral-900 p-6 md:p-10 shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-500 hover:text-neutral-900 dark:hover:text-white text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/60"
          aria-label="Close"
        >
          Close ✕
        </button>

        <h3 className="text-2xl font-bold mb-2 text-neutral-900 dark:text-neutral-50">
          {category.title}
        </h3>
        <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl">
          {category.description}
        </p>

        {/* flex-wrap + justify-center keeps categories with only 2 items looking
            intentional rather than leaving a big empty gap in a fixed grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {category.items.map((item, idx) => (
            <div key={idx} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <MediaCard item={item} onOpen={onOpenItem} compact />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
