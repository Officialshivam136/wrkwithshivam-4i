'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const LETTER = `Dear tomorrow,

I build websites, SaaS products and AI automations for people who'd rather ship than wait. From Bijnor to Zürich to Sydney, the idea is always the same: make it work, make it simple, make it yours.

Got something in mind? Let's write the next page together.

— Shivam`;

/** A letter that writes itself once it scrolls into view. */
export function HeroLetter() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || reduce) return;
    const t = setInterval(() => setCount((c) => (c >= LETTER.length ? c : c + 1)), 26);
    return () => clearInterval(t);
  }, [started, reduce]);

  const shown = reduce ? LETTER : LETTER.slice(0, count);
  const done = shown.length >= LETTER.length;

  return (
    <div
      ref={ref}
      className="relative rounded-2xl border border-border bg-bg-secondary p-6 shadow-sm sm:p-8"
      style={{ transform: 'rotate(-0.6deg)' }}
    >
      <span aria-hidden="true" className="absolute -top-3 left-8 h-6 w-16 -rotate-3 rounded-sm bg-accent/25 backdrop-blur-sm" />
      <p className="mb-4 text-xs font-medium uppercase tracking-widest text-text-tertiary">A letter to tomorrow</p>
      {/* Full text stays in the DOM for screen readers; the visible copy types out. */}
      <p className="sr-only">{LETTER}</p>
      <p aria-hidden="true" className="min-h-[15rem] whitespace-pre-wrap font-serif text-[15px] italic leading-relaxed text-text-primary sm:min-h-[13rem] sm:text-base">
        {shown}
        {!done && <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-accent" />}
      </p>
    </div>
  );
}
