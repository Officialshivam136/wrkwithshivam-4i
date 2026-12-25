'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const PATHS = [
  'M-120 40 C 180 120, 420 -40, 760 110 S 1220 260, 1580 100',
  'M-160 160 C 140 60, 480 280, 820 140 S 1200 10, 1600 180',
  'M-80 290 C 260 190, 520 340, 880 210 S 1260 110, 1580 280',
  'M-140 420 C 220 330, 560 440, 920 300 S 1280 220, 1620 390',
  'M-100 540 C 300 420, 620 560, 980 410 S 1340 320, 1600 490',
];

/**
 * Aceternity UI–style animated SVG Background Beams in subtle cinema gold & ice-blue tones.
 */
export function BackgroundBeams({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_82%)]',
        className
      )}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {PATHS.map((_, i) => (
            <motion.linearGradient
              key={`grad-${i}`}
              id={`cinema-beam-${i}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: '0%', x2: '0%', y1: '0%', y2: '0%' }}
              animate={
                reduce
                  ? { x1: '20%', x2: '80%', y1: '0%', y2: '0%' }
                  : {
                      x1: ['-10%', '110%'],
                      x2: ['-30%', '90%'],
                      y1: ['0%', '20%'],
                      y2: ['20%', '0%'],
                    }
              }
              transition={{
                duration: 7 + i * 1.4,
                repeat: Infinity,
                repeatType: 'loop',
                ease: 'linear',
                delay: i * 1.1,
              }}
            >
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
              <stop offset="35%" stopColor={i % 2 === 0 ? '#ffcf7a' : '#7ba4d9'} stopOpacity="0.65" />
              <stop offset="65%" stopColor={i % 2 === 0 ? '#e9b93a' : '#5eead4'} stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </motion.linearGradient>
          ))}
        </defs>

        {PATHS.map((d, i) => (
          <g key={`beam-${i}`}>
            <path
              d={d}
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="1"
              className="text-text-primary"
            />
            <path
              d={d}
              stroke={`url(#cinema-beam-${i})`}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
