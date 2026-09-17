'use client';

export function getEmbedUrl(item) {
  if (item.platform === 'youtube') {
    return `https://www.youtube-nocookie.com/embed/${item.videoId}`;
  }
  if (item.platform === 'vimeo') {
    return `https://player.vimeo.com/video/${item.videoId}`;
  }
  return item.src;
}

export function getThumbnail(item) {
  if (item.thumbnail) return item.thumbnail;
  if (item.platform === 'youtube') {
    return `https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`;
  }
  return null;
}

// 'vertical' -> Shorts/reels (9:16), 'horizontal' -> standard video (16:9)
const aspectClass = (aspect) => (aspect === 'vertical' ? 'aspect-[9/16]' : 'aspect-[16/9]');

export default function MediaCard({ item, onOpen, compact = false }) {
  const isVideo = item.type === 'video';
  const thumb = getThumbnail(item);
  const wrapperWidth = item.aspect === 'vertical' ? 'max-w-[220px] mx-auto' : 'w-full';

  return (
    <div className={`card-project flex flex-col h-full ${compact ? 'p-4' : ''}`}>
      <div className={wrapperWidth}>
        <button
          type="button"
          onClick={() => onOpen(item)}
          className={`group relative mb-5 block w-full overflow-hidden rounded-xl ${aspectClass(item.aspect)} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/60`}
          aria-label={`Open ${item.title}`}
        >
          {thumb ? (
            <img
              src={thumb}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] dark:brightness-90"
            />
          ) : (
            <div className="h-full w-full bg-neutral-200 dark:bg-neutral-800" />
          )}
          {isVideo && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-soft">
                <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-ink-500">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          )}
        </button>
      </div>

      {item.tag && (
        <span className="mb-3 inline-flex w-fit items-center rounded-full bg-accent/10 px-3 py-1 text-xs md:text-[13px] font-medium text-accent leading-none">
          {item.tag}
        </span>
      )}

      <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-neutral-50">
        {item.title}
      </h3>

      {item.description && (
        <p className="text-neutral-600 dark:text-neutral-400 flex-grow leading-relaxed text-sm">
          {item.description}
        </p>
      )}
    </div>
  );
}
