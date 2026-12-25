'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const CHAPTERS = [
  { id: 'hero', num: '01', label: 'Opening Shot', mood: 'EXT. BIJNOR — SUNRISE' },
  { id: 'work', num: '02', label: 'Selected Work', mood: 'EXT. STUDIO — GOLDEN HOUR' },
  { id: 'services', num: '03', label: 'What We Build', mood: 'INT. LAB — CYAN KEY' },
  { id: 'process', num: '04', label: 'The Process', mood: 'INT. STAGE — DRAFTING' },
  { id: 'about', num: '05', label: 'The Director', mood: 'INT. ARCHIVE — WARM LIGHT' },
  { id: 'experience', num: '06', label: 'Experience', mood: 'INT. TIMELINE — DUSK' },
  { id: 'stack', num: '07', label: 'Tech Core', mood: 'EXT. ORBIT — NIGHT' },
  { id: 'reach', num: '08', label: 'Global Reach', mood: 'EXT. HORIZON — NIGHT' },
  { id: 'contact', num: '09', label: 'That’s a Wrap', mood: 'INT. SOUNDSTAGE — FINAL' },
] as const;

/**
 * Cinema HUD inspired by @genz.webdeveloper (genzwebdeveloper.com):
 * - Live active chapter indicator + scroll progress gauge (bottom-left)
 * - Right-edge chapter director rail (desktop)
 * - Context-aware floating cursor pill reading `data-cursor="..."`
 */
export function ChapterHUD() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(-120);
  const my = useMotionValue(-120);
  const sx = useSpring(mx, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 380, damping: 32, mass: 0.4 });

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));

      const marker = window.scrollY + window.innerHeight * 0.36;
      let current = 0;
      CHAPTERS.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= marker) current = idx;
      });
      setActiveIdx(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        setCursorVisible(false);
        return;
      }
      mx.set(e.clientX + 18);
      my.set(e.clientY + 18);
      const target = (e.target as HTMLElement | null)?.closest?.('[data-cursor]');
      const label = target?.getAttribute('data-cursor') || null;
      setCursorText(label);
      setCursorVisible(Boolean(label));
    };
    const onLeave = () => setCursorVisible(false);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mx, my, reduceMotion]);

  const active = CHAPTERS[activeIdx];
  const pct = Math.round(progress * 100);

  return (
    <>
      {/* Bottom-left live cinema chapter readout */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 left-4 z-40 hidden items-center gap-3 rounded-full border border-border-light bg-bg-secondary/75 px-3.5 py-2 backdrop-blur-xl sm:flex"
      >
        <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-accent tabular-nums">
          {active.num}
        </span>
        <span aria-hidden="true" className="h-3 w-px bg-border-light" />
        <div className="leading-none">
          <p className="font-display text-xs tracking-[0.08em] text-text-primary uppercase">
            {active.label}
          </p>
          <p className="mt-0.5 font-mono text-[9px] tracking-[0.12em] text-text-tertiary">
            {active.mood}
          </p>
        </div>
        <span aria-hidden="true" className="h-3 w-px bg-border-light" />
        <span className="font-mono text-[10px] text-text-secondary tabular-nums">
          {String(pct).padStart(2, '0')}%
        </span>
      </div>

      {/* Right-edge chapter director rail (desktop) */}
      <nav
        aria-label="Scene chapters"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {CHAPTERS.map((ch, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              aria-label={`Jump to chapter ${ch.num}: ${ch.label}`}
              data-cursor={ch.num}
              className="group flex items-center gap-2 rounded-full py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className={`font-mono text-[9px] tracking-[0.12em] uppercase transition-all duration-200 ${
                  isCurrent
                    ? 'translate-x-0 text-accent opacity-100'
                    : 'translate-x-1 text-text-tertiary opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {ch.num} {ch.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'h-1.5 w-6 bg-accent shadow-[0_0_12px_rgba(255,207,122,0.75)]'
                    : 'h-1.5 w-1.5 bg-text-tertiary/45 group-hover:w-3 group-hover:bg-text-primary'
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* Bottom-right direct chat / scene orb */}
      <a
        href="#contact"
        aria-label="Start a project"
        data-cursor="CHAT"
        className="group fixed bottom-4 right-4 z-40 flex h-12 items-center gap-2.5 rounded-full border border-accent/40 bg-bg-secondary/85 pl-3.5 pr-4 shadow-[0_12px_36px_-10px_rgba(233,185,58,0.45)] backdrop-blur-xl transition-all duration-300 hover:border-accent hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-text-primary uppercase">
          Let&apos;s build
        </span>
      </a>

      {/* Custom cursor pill (desktop pointer only) */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: sx, y: sy }}
          animate={{ opacity: cursorVisible ? 1 : 0, scale: cursorVisible ? 1 : 0.75 }}
          transition={{ duration: 0.16 }}
          className="pointer-events-none fixed left-0 top-0 z-[70] hidden rounded-full border border-accent/60 bg-[#05060a]/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#ffcf7a] shadow-[0_6px_20px_rgba(0,0,0,0.5)] backdrop-blur-md md:block"
        >
          {cursorText}
        </motion.div>
      )}
    </>
  );
}
