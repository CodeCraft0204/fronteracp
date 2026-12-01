import { useMemo, useState } from 'react';

export type GridProject = {
  slug: string;
  name: string;
  assetType: string;
  category: string;
  status: string;
  location: string;
  market: string;
  headline: string;
  image: { src: string; srcSet: string };
  alt: string;
};

type Props = { projects: GridProject[] };

export default function PortfolioGrid({ projects }: Props) {
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [active, setActive] = useState('All');

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [projects]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-sand pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div role="tablist" aria-label="Filter projects by asset class" className="flex flex-wrap gap-x-8 gap-y-3">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`group relative flex items-baseline gap-2 pb-1 text-[11px] font-semibold tracking-[0.26em] uppercase transition-colors ${
                active === c ? 'text-teal' : 'text-ink/45 hover:text-teal'
              }`}
            >
              {c}
              <sup className="text-[9px] tracking-normal text-sage-700">{counts[c]}</sup>
              <span
                className={`absolute -bottom-[25px] left-0 h-px bg-teal transition-all duration-500 ${
                  active === c ? 'w-full' : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>
        <p className="text-[12px] tracking-[0.08em] text-ink/50" aria-live="polite">
          Showing {active === 'All' ? projects.length : counts[active]} of {projects.length} projects
        </p>
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const visible = active === 'All' || p.category === active;
          return (
            <li
              key={p.slug}
              className={`transition-all duration-700 ease-(--ease-luxe) ${visible ? '' : 'hidden'}`}
              style={{ animation: visible ? `grid-in 0.9s ${(i % 3) * 90}ms both cubic-bezier(.16,1,.3,1)` : undefined }}
            >
              <a href={`/portfolio/${p.slug}`} className="group block">
                <div className="img-zoom relative aspect-[4/5] bg-stone">
                  <img
                    src={p.image.src}
                    srcSet={p.image.srcSet}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ viewTransitionName: `project-${p.slug}` }}
                  />
                  <span className="chip absolute top-4 left-4">{p.status}</span>
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow">{p.market}</p>
                    <h3 className="mt-2 font-display text-[2rem] leading-tight font-light text-teal">
                      <span className="link-underline">{p.name}</span>
                    </h3>
                    <p className="mt-1 text-[13px] text-ink/60">
                      {p.assetType} · {p.location}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-7 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal/20 text-teal transition-all duration-500 group-hover:border-teal group-hover:bg-teal group-hover:text-ivory"
                  >
                    →
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
      <style>{`@keyframes grid-in { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: none } }`}</style>
    </div>
  );
}
