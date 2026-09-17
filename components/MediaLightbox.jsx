'use client';

import { useEffect } from 'react';
import { getEmbedUrl, getThumbnail } from './MediaCard';

export default function MediaLightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  const isVideo = item.type === 'video';
  const isVertical = item.aspect === 'vertical';

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-ink-700/90 backdrop-blur-sm p-4 py-10 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className={`relative w-full my-auto ${isVertical ? 'max-w-sm' : 'max-w-4xl'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/80 hover:text-white text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          aria-label="Close"
        >
          Close ✕
        </button>

        <div className="pt-6">
          {isVideo ? (
            <div className={`${isVertical ? 'aspect-[9/16]' : 'aspect-[16/9]'} w-full overflow-hidden rounded-2xl shadow-card`}>
              <iframe
                src={getEmbedUrl(item)}
                title={item.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <img
              src={item.src || getThumbnail(item)}
              alt={item.title}
              className="max-h-[70vh] w-full rounded-2xl object-contain shadow-card"
            />
          )}

          <div className="mt-4 pb-4 text-center text-white/90">
            <p className="font-semibold">{item.title}</p>
            {item.description && (
              <p className="mt-1 text-sm text-white/70">{item.description}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
