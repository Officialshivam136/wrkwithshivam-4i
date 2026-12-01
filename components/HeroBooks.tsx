'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from '@/data/projects';
import { withBase } from '@/lib/runtime';

const books = projects.filter((p) => p.image && p.status === 'published');
const spring = { type: 'spring', stiffness: 150, damping: 20 } as const;

/** Projects as hardcover books on a shelf. The one in front is open to its cover. */
export function HeroBooks() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = books.length;

  useEffect(() => {
    if (reduce || paused || n < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 4200);
    return () => clearInterval(t);
  }, [reduce, paused, n]);

  if (n === 0) return null;
  const current = books[active];
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[340px]"
        style={{ perspective: 1100 }}
        role="group"
        aria-roledescription="carousel"
        aria-label="Projects"
      >
        <div className="absolute inset-0 grid place-items-center">
          {books.map((p, i) => {
            let rel = (((i - active) % n) + n) % n;
            if (rel > n / 2) rel -= n;
            const visible = Math.abs(rel) <= 2;
            const front = rel === 0;
            return (
              <motion.button
                key={p.id}
                type="button"
                aria-label={front ? `${p.title} — view my work` : `Show ${p.title}`}
                aria-current={front}
                tabIndex={visible ? 0 : -1}
                onClick={() => (front ? document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) : setActive(i))}
                initial={false}
                animate={{
                  x: `${rel * 62}%`,
                  scale: front ? 1 : 0.82 - Math.abs(rel) * 0.05,
                  rotateY: rel * -32,
                  opacity: visible ? 1 : 0,
                }}
                transition={reduce ? { duration: 0 } : spring}
                style={{ zIndex: 10 - Math.abs(rel), pointerEvents: visible ? 'auto' : 'none', transformStyle: 'preserve-3d' }}
                className="col-start-1 row-start-1 aspect-[3/4] w-[170px] cursor-pointer rounded-r-md rounded-l-sm text-left shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-[205px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBase(p.image)}
                  alt=""
                  draggable={false}
                  className="h-full w-full rounded-r-md rounded-l-sm object-cover object-top"
                />
                {/* Spine, page edge and a little sheen so it reads as a book */}
                <span className="pointer-events-none absolute inset-y-0 left-0 w-3.5 rounded-l-sm bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
                <span className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-white/25" />
                <span className="pointer-events-none absolute inset-y-0 right-0 w-1 rounded-r-md bg-gradient-to-l from-white/30 to-transparent" />
                <span className="pointer-events-none absolute inset-0 rounded-r-md bg-gradient-to-br from-white/15 via-transparent to-black/30" />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Shelf */}
      <div aria-hidden="true" className="mx-auto -mt-3 h-2 w-full max-w-[520px] rounded-full bg-gradient-to-b from-border-light to-transparent opacity-80" />

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="min-w-0" aria-live="polite">
          <p className="truncate font-heading text-lg font-bold text-text-primary">{current.title}</p>
          <p className="text-xs text-text-tertiary">
            {current.category} · {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              aria-label={d < 0 ? 'Previous project' : 'Next project'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light text-text-primary transition-colors hover:border-accent hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={d < 0 ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
