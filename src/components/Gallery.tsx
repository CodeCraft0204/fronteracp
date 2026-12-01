import { useCallback, useEffect, useRef, useState } from 'react';

type Img = { src: string; srcSet: string; full: string; alt: string; width: number; height: number };
type Props = { images: Img[]; title: string };

export default function Gallery({ images, title }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open, close, step]);

  // Editorial rhythm: first image wide, then pairs
  const span = (i: number) => (i === 0 || (images.length > 3 && i % 3 === 0) ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]');

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {images.map((img, i) => (
          <li key={img.src} className={span(i)}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group img-zoom relative block h-full w-full cursor-zoom-in bg-stone"
              aria-label={`Open image ${i + 1} of ${images.length}: ${img.alt}`}
            >
              <img
                src={img.src}
                srcSet={img.srcSet}
                sizes={i === 0 ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center bg-paper/90 text-teal opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                +
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 text-ivory backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="flex items-center justify-between px-6 py-5 sm:px-10">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase tabular-nums">
              {title} <span className="mx-3 opacity-40">—</span> {String(open + 1).padStart(2, '0')} /{' '}
              {String(images.length).padStart(2, '0')}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="flex h-11 w-11 items-center justify-center border border-ivory/25 hover:bg-ivory hover:text-ink"
              aria-label="Close gallery"
            >
              ✕
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
            <img
              key={images[open].full}
              src={images[open].full}
              alt={images[open].alt}
              className="max-h-full max-w-full object-contain"
              style={{ animation: 'lb-in .6s cubic-bezier(.16,1,.3,1)' }}
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 flex h-12 w-12 items-center justify-center border border-ivory/25 bg-ink/40 hover:bg-ivory hover:text-ink sm:left-6"
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 flex h-12 w-12 items-center justify-center border border-ivory/25 bg-ink/40 hover:bg-ivory hover:text-ink sm:right-6"
                  aria-label="Next image"
                >
                  →
                </button>
              </>
            )}
          </div>
          <p className="px-6 py-5 text-center text-[13px] text-ivory/70 sm:px-10">{images[open].alt}</p>
          <style>{`@keyframes lb-in { from { opacity: 0; transform: scale(.97) } to { opacity: 1; transform: none } }`}</style>
        </div>
      )}
    </>
  );
}
