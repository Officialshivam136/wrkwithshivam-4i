'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { HeroBooks } from '@/components/HeroBooks';
import { HeroLetter } from '@/components/HeroLetter';
import { siteConfig } from '@/data/site';
import { withBase } from '@/lib/runtime';

const ease = [0.22, 1, 0.36, 1] as const;
const NAME = ['SHIVAM', 'SINGH'];
const nameSize = 'text-[clamp(3.6rem,17vw,11.5rem)]';

export function Hero() {
  const reduce = useReducedMotion();
  const nameRef = useRef<HTMLDivElement>(null);
  const [ink, setInk] = useState(true);

  // The ink intro plays once per visit, and not at all for reduced motion.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('ink-intro') === '1';
      sessionStorage.setItem('ink-intro', '1');
    } catch {
      /* storage blocked: just play it */
    }
    if (reduce || seen) setInk(false);
  }, [reduce]);

  // The ink spotlight: the outlined name fills in under the pointer.
  const onMove = (e: React.PointerEvent) => {
    const el = nameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const onLeave = () => {
    nameRef.current?.style.setProperty('--mx', '-999px');
  };

  const delay = ink && !reduce ? 1.0 : 0.1;

  const lines = (fill: boolean) =>
    NAME.map((word) => (
      <span
        key={word}
        className={`block text-left ${
          fill ? 'text-accent' : 'text-transparent [-webkit-text-stroke:1.5px_var(--text-primary)] sm:[-webkit-text-stroke:2px_var(--text-primary)]'
        }`}
      >
        {word}
      </span>
    ));

  return (
    <section id="hero" className="relative overflow-hidden" onPointerMove={onMove} onPointerLeave={onLeave}>
      {ink && !reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] bg-[#0b0b0f]"
          initial={{ clipPath: 'circle(150% at 50% 55%)' }}
          animate={{ clipPath: 'circle(0% at 50% 55%)' }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => setInk(false)}
        />
      )}

      <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-24 md:px-8 md:pt-28 lg:px-12">
        {/* Top line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay }}
          className="flex items-center justify-between gap-4 text-xs font-medium text-text-tertiary"
        >
          <span>Portfolio · {new Date().getFullYear()}</span>
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new projects
          </span>
        </motion.div>

        {/* Name and portrait */}
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div ref={nameRef} style={{ '--mx': '-999px', '--my': '-999px' } as React.CSSProperties} className="min-w-0">
            <h1 className="relative select-none font-heading font-bold leading-[0.86] tracking-tight">
              <span className="sr-only">Shivam Singh</span>
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: delay + 0.25, ease }}
                className={`relative block ${nameSize}`}
              >
                {lines(false)}
                <span
                  className="absolute inset-0 block"
                  style={{
                    WebkitMaskImage: 'radial-gradient(circle 170px at var(--mx) var(--my), #000 35%, transparent 100%)',
                    maskImage: 'radial-gradient(circle 170px at var(--mx) var(--my), #000 35%, transparent 100%)',
                  }}
                >
                  {lines(true)}
                </span>
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: delay + 0.1, ease }}
            className="relative mx-auto aspect-[4/5] w-[min(62vw,240px)] shrink-0 overflow-hidden rounded-t-[999px] rounded-b-2xl border border-border-light bg-bg-elevated shadow-2xl lg:mx-0 lg:w-[290px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBase('/shivam-singh.jpg')}
              alt="Portrait of Shivam Singh"
              className="h-full w-full object-cover object-top"
              fetchPriority="high"
            />
          </motion.div>
        </div>

        {/* Intro, letter, books */}
        <div className="mt-14 grid items-start gap-12 md:mt-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: delay + 0.5 }}
              className="font-heading text-2xl font-bold leading-snug text-text-primary sm:text-3xl"
            >
              Full-stack developer and AI Engineer at {siteConfig.company.name}.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: delay + 0.6 }}
              className="mt-4 max-w-lg leading-relaxed text-text-secondary"
            >
              I design and engineer modern websites, SaaS products, AI automations and AI-powered systems for startups and businesses.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: delay + 0.7 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button variant="primary" size="lg" href="#work">
                View My Work
              </Button>
              <Button variant="secondary" size="lg" href="#contact">
                Start a Project
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: delay + 0.8 }}
              className="mt-12 max-w-lg"
            >
              <HeroLetter />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: delay + 0.7 }}
            className="lg:pt-4"
          >
            <HeroBooks />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
