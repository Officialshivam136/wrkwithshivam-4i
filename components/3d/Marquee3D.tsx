'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { withBase } from '@/lib/runtime';
import { getFeaturedProjects } from '@/data/projects';

/**
 * Aceternity UI–style 3D Perspective Marquee showcasing real project screens
 * tilted in isometric 3D space with smooth continuous motion.
 */
export function Marquee3D() {
  const reduce = useReducedMotion();
  const projectImages = getFeaturedProjects()
    .filter((p) => p.image)
    .map((p) => ({ title: p.title, category: p.category, src: withBase(p.image) }));

  // Build 4 angled columns repeating the real project images so the 3D plane feels dense and rich.
  const cols = [0, 1, 2, 3].map((colIdx) =>
    Array.from({ length: 4 }, (_, i) => projectImages[(i + colIdx) % projectImages.length])
  );

  return (
    <div
      aria-hidden="true"
      className="relative h-[22rem] w-full overflow-hidden rounded-2xl border border-border-light bg-bg-secondary/40 backdrop-blur-sm sm:h-[26rem]"
    >
      <div className="absolute inset-0 flex items-center justify-center [perspective:1200px]">
        <div
          style={{
            transform: 'rotateX(52deg) rotateZ(-28deg) scale(1.18)',
            transformStyle: 'preserve-3d',
          }}
          className="grid w-[125%] grid-cols-4 gap-3 sm:gap-4"
        >
          {cols.map((col, colIdx) => {
            const goingUp = colIdx % 2 === 0;
            return (
              <motion.div
                key={colIdx}
                className="flex flex-col gap-3 sm:gap-4"
                animate={
                  reduce
                    ? undefined
                    : { y: goingUp ? ['0%', '-24%'] : ['-24%', '0%'] }
                }
                transition={{
                  duration: 18 + colIdx * 3,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'linear',
                }}
              >
                {col.map((item, idx) => (
                  <div
                    key={`${colIdx}-${idx}`}
                    className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-[#090a10] shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
                  >
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      unoptimized
                      sizes="260px"
                      className="object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2.5 font-mono text-[9px] tracking-[0.12em] text-white/85 uppercase">
                      {item.title}
                    </span>
                  </div>
                ))}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Vignette mask so the 3D plane emerges smoothly from obsidian darkness */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--bg-primary)_96%)]" />
    </div>
  );
}
