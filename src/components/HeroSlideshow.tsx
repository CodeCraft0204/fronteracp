import { useCallback, useEffect, useRef, useState } from 'react';

export type Slide = {
  src: string;
  srcSet: string;
  alt: string;
  title: string;
  meta: string;
  href: string;
};

type Props = { slides: Slide[]; interval?: number };

export default function HeroSlideshow({ slides, interval = 6500 }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
  }, []);

  const go = useCallback((next: number) => setIndex((next + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || reduced) return;
    timer.current = window.setTimeout(() => go(index + 1), interval);
    return () => window.clearTimeout(timer.current);
  }, [index, paused, reduced, interval, go]);

  const current = slides[index];

  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <div className="absolute inset-0 overflow-hidden bg-stone">
        {slides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            srcSet={s.srcSet}
            sizes="(min-width: 1024px) 46vw, 100vw"
            alt={i === index ? s.alt : ''}
            aria-hidden={i !== index}
            loading="eager"
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-(--ease-luxe) ${
              i === index ? 'animate-kenburns opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/35 to-transparent" />
      </div>

      {/* caption card */}
      <a
        href={current.href}
        className="group absolute bottom-0 left-0 z-10 block w-[calc(100%-1.5rem)] bg-paper p-6 pr-8 sm:w-[min(60%,380px)] sm:p-7 lg:-left-10"
        aria-live="polite"
      >
        <span className="eyebrow block">{current.meta}</span>
        <span className="mt-3 block font-display text-[1.75rem] leading-tight font-light text-teal">{current.title}</span>
        <span className="link-arrow mt-4">
          View project <span className="arrow">→</span>
        </span>
      </a>

      {/* controls */}
      <div className="absolute right-0 bottom-0 z-10 hidden items-center gap-5 p-5 text-ivory sm:flex sm:p-6">
        <span className="font-sans text-[11px] font-semibold tracking-[0.25em] tabular-nums">
          {String(index + 1).padStart(2, '0')}
          <span className="mx-2 opacity-50">/</span>
          {String(slides.length).padStart(2, '0')}
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="flex h-10 w-10 items-center justify-center border border-ivory/40 transition hover:bg-ivory hover:text-teal"
            aria-label="Previous project"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="flex h-10 w-10 items-center justify-center border border-ivory/40 transition hover:bg-ivory hover:text-teal"
            aria-label="Next project"
          >
            →
          </button>
        </div>
      </div>

      {/* progress */}
      <div className="absolute inset-x-0 top-0 z-10 flex gap-1.5 p-5 sm:p-6">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            className="relative h-6 flex-1"
            aria-label={`Show ${s.title}`}
            aria-current={i === index}
          >
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ivory/35" />
            <span
              key={i === index ? `${index}-${paused}` : i}
              className="absolute top-1/2 left-0 h-px -translate-y-1/2 bg-ivory"
              style={{
                width: i < index ? '100%' : i === index ? (paused || reduced ? '100%' : '0%') : '0%',
                animation:
                  i === index && !paused && !reduced ? `hero-progress ${interval}ms linear forwards` : undefined,
              }}
            />
          </button>
        ))}
      </div>
      <style>{`@keyframes hero-progress { from { width: 0% } to { width: 100% } }`}</style>
    </div>
  );
}
