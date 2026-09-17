'use client';

import { getThumbnail } from './MediaCard';

export default function CategoryCard({ category, onOpen }) {
  const preview = category.items.slice(0, 3);

  return (
    <button
      type="button"
      onClick={() => onOpen(category)}
      className="card-project group flex flex-col h-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/60"
    >
      <div className="mb-6 grid grid-cols-3 gap-2 overflow-hidden rounded-xl">
        {preview.map((item, idx) => (
          <div key={idx} className="aspect-square overflow-hidden bg-neutral-200 dark:bg-neutral-800">
            <img
              src={getThumbnail(item)}
              alt=""
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] dark:brightness-90"
            />
          </div>
        ))}
        {/* Fill any remaining slots so the row never looks sparse */}
        {Array.from({ length: Math.max(0, 3 - preview.length) }).map((_, idx) => (
          <div key={`fill-${idx}`} className="aspect-square bg-accent/10" />
        ))}
      </div>

      <span className="mb-3 inline-flex w-fit items-center rounded-full bg-accent/10 px-3 py-1 text-xs md:text-[13px] font-medium text-accent leading-none">
        {category.items.length} {category.items.length === 1 ? 'video' : 'videos'}
      </span>

      <h3 className="text-xl font-bold mb-3 text-neutral-900 dark:text-neutral-50">
        {category.title}
      </h3>

      <p className="text-neutral-600 dark:text-neutral-400 flex-grow leading-relaxed text-sm md:text-[15px]">
        {category.description}
      </p>

      <span className="mt-4 text-sm font-semibold text-accent">View all →</span>
    </button>
  );
}
