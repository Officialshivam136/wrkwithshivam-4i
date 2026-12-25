'use client';

import React, { createContext, useContext, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

const MouseEnterContext = createContext<[boolean, React.Dispatch<React.SetStateAction<boolean>>] | undefined>(undefined);

const springCfg = { stiffness: 200, damping: 22, mass: 0.65 };

/**
 * Aceternity UI–style 3D Card container.
 * Tilts smoothly in 3D space toward the pointer while child <CardItem> layers pop forward along the Z axis.
 */
export function CardContainer({
  children,
  className,
  containerClassName,
  maxTilt = 9,
  glare = true,
  cursorLabel,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  maxTilt?: number;
  glare?: boolean;
  cursorLabel?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMouseEntered, setIsMouseEntered] = useState(false);
  const reduceMotion = useReducedMotion();

  const rotateX = useSpring(0, springCfg);
  const rotateY = useSpring(0, springCfg);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useSpring(0, { stiffness: 220, damping: 26 });
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(255, 207, 122, 0.14), transparent 62%)`;

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - left) / width;
    const py = (e.clientY - top) / height;
    rotateY.set((px - 0.5) * 2 * maxTilt);
    rotateX.set((0.5 - py) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    setIsMouseEntered(true);
  };

  const handleMouseLeave = () => {
    setIsMouseEntered(false);
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <MouseEnterContext.Provider value={[isMouseEntered, setIsMouseEntered]}>
      <div
        className={cn('h-full [perspective:1200px]', containerClassName)}
        data-cursor={cursorLabel}
      >
        <motion.div
          ref={containerRef}
          onPointerEnter={handleMouseEnter}
          onPointerMove={handleMouseMove}
          onPointerLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className={cn(
            'relative h-full w-full will-change-transform [transform-style:preserve-3d]',
            className
          )}
        >
          {children}
          {glare && (
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg, opacity: glareOpacity }}
              className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
            />
          )}
        </motion.div>
      </div>
    </MouseEnterContext.Provider>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'h-full w-full [transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardItem({
  as: Tag = 'div',
  children,
  className,
  translateZ = 0,
  translateX = 0,
  translateY = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  ...rest
}: {
  as?: React.ElementType;
  children?: React.ReactNode;
  className?: string;
  translateZ?: number | string;
  translateX?: number | string;
  translateY?: number | string;
  rotateX?: number | string;
  rotateY?: number | string;
  rotateZ?: number | string;
  [key: string]: unknown;
}) {
  const [isMouseEntered] = useMouseEnter();
  const reduceMotion = useReducedMotion();

  const z = typeof translateZ === 'number' ? `${translateZ}px` : translateZ;
  const x = typeof translateX === 'number' ? `${translateX}px` : translateX;
  const y = typeof translateY === 'number' ? `${translateY}px` : translateY;

  const transform =
    isMouseEntered && !reduceMotion
      ? `translateX(${x}) translateY(${y}) translateZ(${z}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
      : 'translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)';

  return (
    <Tag
      style={{ transform, transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={cn(className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function useMouseEnter() {
  const context = useContext(MouseEnterContext);
  if (!context) {
    return [false, () => {}] as const;
  }
  return context;
}
