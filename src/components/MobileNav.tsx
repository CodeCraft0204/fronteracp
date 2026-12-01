import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

type Item = { label: string; href: string };

type Props = {
  items: Item[];
  current: string;
  logoSrc: string;
  phone: string;
  phoneHref: string;
  email: string;
};

export default function MobileNav({ items, current, logoSrc, phone, phoneHref, email }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener('astro:before-swap', close);
    return () => document.removeEventListener('astro:before-swap', close);
  }, []);

  const overlay = (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className={`fixed inset-0 z-[70] flex flex-col bg-ivory transition-[opacity,visibility] duration-500 ${
        open ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <a href="/" aria-label="Frontera Capital Partners — Home">
          <img src={logoSrc} alt="Frontera Capital Partners" className="h-12 w-auto" />
        </a>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="flex h-11 w-11 items-center justify-center text-teal"
          aria-label="Close menu"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M3 3l16 16M19 3L3 19" />
          </svg>
        </button>
      </div>

      <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center gap-1">
        {items.map((item, i) => {
          const active = current === item.href || current.startsWith(item.href + '/');
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={active ? 'page' : undefined}
              className={`group flex items-baseline gap-5 border-b border-sand py-4 font-display text-[2.6rem] leading-none font-light text-teal transition-all duration-700 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
            >
              <span className="font-sans text-[10px] font-semibold tracking-[0.3em] text-sage-700">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={active ? 'italic' : ''}>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="container-x space-y-1 pb-10 text-[13px] text-ink/70">
        <a href={phoneHref} className="block">
          {phone}
        </a>
        <a href={`mailto:${email}`} className="block">
          {email}
        </a>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        className="flex h-11 w-11 items-center justify-center text-teal lg:hidden"
      >
        <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M0 1h26M8 13h18" />
        </svg>
      </button>
      {mounted && createPortal(overlay, document.body)}
    </>
  );
}
