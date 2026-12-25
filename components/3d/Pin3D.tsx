'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Aceternity UI–style 3D Pin.
 * On hover, tilts the surface into perspective and lifts a glowing gold locator pin with pulsing ground rings.
 */
export function PinContainer({
  children,
  title,
  href,
  className,
  containerClassName,
  external = false,
}: {
  children: React.ReactNode;
  title?: string;
  href?: string;
  className?: string;
  containerClassName?: string;
  external?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  const inner = (
    <div
      className={cn('group/pin relative z-10 cursor-pointer', containerClassName)}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      data-cursor={external ? 'LIVE' : 'VIEW'}
    >
      <div
        style={{
          perspective: '1000px',
          transform: 'rotateX(70deg) translateZ(0deg)',
        }}
        className="absolute left-1/2 top-1/2 ml-[0.09375rem] mt-4 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <div
          style={{
            transform:
              hovered && !reduceMotion
                ? 'translate(-50%,-50%) rotateX(40deg) scale(0.86)'
                : 'translate(-50%,-50%) rotateX(0deg) scale(1)',
          }}
          className="absolute left-1/2 top-1/2 flex items-start justify-start overflow-hidden rounded-2xl border border-border-light bg-bg-secondary/90 p-1 shadow-[0_18px_48px_rgba(0,0,0,0.45)] transition duration-500"
        />
      </div>

      {/* Main tilted surface */}
      <div
        style={{
          perspective: '1100px',
        }}
      >
        <div
          style={{
            transform:
              hovered && !reduceMotion
                ? 'rotateX(14deg) scale(0.96)'
                : 'rotateX(0deg) scale(1)',
            transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={cn('relative overflow-hidden rounded-2xl', className)}
        >
          {children}
        </div>
      </div>

      {/* Floating Pin Overlay */}
      {title && (
        <div
          className={cn(
            'pointer-events-none absolute inset-x-0 -top-6 z-40 flex flex-col items-center justify-center transition-opacity duration-300',
            hovered ? 'opacity-100' : 'opacity-0'
          )}
        >
          <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-[#0b0c12]/90 px-3.5 py-1 font-mono text-[11px] font-medium text-[#ffcf7a] shadow-[0_8px_24px_rgba(233,185,58,0.28)] backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#ffcf7a]" />
            {title}
          </span>
          <motion.span
            animate={hovered && !reduceMotion ? { height: 42, opacity: 1 } : { height: 8, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-px bg-gradient-to-b from-[#ffcf7a] via-[#ffcf7a]/50 to-transparent"
          />
          <span className="h-1.5 w-1.5 rounded-full bg-[#ffcf7a] shadow-[0_0_12px_3px_rgba(255,207,122,0.75)]" />
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
      >
        {inner}
      </a>
    );
  }
  return inner;
}
