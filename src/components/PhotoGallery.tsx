import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PHOTO_FRAMES } from '../data/portfolio';
import { assetUrl } from '../utils/assets';

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % PHOTO_FRAMES.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + PHOTO_FRAMES.length) % PHOTO_FRAMES.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex]);

  const current = activeIndex !== null ? PHOTO_FRAMES[activeIndex] : null;

  return (
    <section
      id="frames"
      className="border-y py-16 sm:py-24"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-soft)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="font-mono-tech text-xs font-medium uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              04 // Through My Lens
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Personal Frames & Travel
            </h2>
          </div>
          <p
            className="inline-flex items-center gap-2 text-xs font-mono-tech"
            style={{ color: 'var(--ink-muted)' }}
          >
            <Camera className="h-3.5 w-3.5" style={{ color: 'var(--teal)' }} />
            All photographs taken by me · Click to inspect
          </p>
        </div>

        {/* Contact-sheet bento grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHOTO_FRAMES.map((frame, index) => {
            const spanClass =
              index === 0 || index === 2 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-1';
            const heightClass =
              index === 0 || index === 2 ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[4/4.2]';
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`card-surface group relative cursor-pointer overflow-hidden rounded-2xl text-left ${spanClass}`}
              >
                <div className={`overflow-hidden ${heightClass}`}>
                  <img
                    src={assetUrl(frame.file)}
                    alt={`${frame.title} — ${frame.place}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
                <div className="absolute top-3 left-3">
                  <span className="rounded-md bg-black/55 px-2 py-0.5 font-mono-tech text-[10px] tracking-wider text-amber-300/95 backdrop-blur-sm">
                    {frame.frameCode}
                  </span>
                </div>
                <div className="absolute inset-x-3.5 bottom-3.5 text-white">
                  <p className="font-display text-sm font-semibold leading-snug">{frame.title}</p>
                  <p className="text-[11px] text-white/75">{frame.place}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {current && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + PHOTO_FRAMES.length) % PHOTO_FRAMES.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-white/15 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <figure
            className="max-h-[86vh] max-w-4xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={assetUrl(current.file)}
              alt={`${current.title} — ${current.place}`}
              className="max-h-[74vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-white">
              <div>
                <p className="font-display text-base font-semibold">
                  {current.title}{' '}
                  <span className="font-normal text-white/65">· {current.place}</span>
                </p>
                <p className="text-xs text-white/75">{current.note}</p>
              </div>
              <span className="font-mono-tech text-xs text-amber-300">
                {current.frameCode} ({activeIndex + 1}/{PHOTO_FRAMES.length})
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % PHOTO_FRAMES.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-white/15 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
