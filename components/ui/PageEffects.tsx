'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** Thin bar at the very top showing how far down the page you are. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#ffcf7a] via-[#fff0c9] to-[#7ba4d9] shadow-[0_0_12px_rgba(255,207,122,0.7)]"
    />
  );
}

/** Soft cinema gold spotlight aura + subtle film grain overlay. */
function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 90, damping: 22 });
  const sy = useSpring(y, { stiffness: 90, damping: 22 });

  useEffect(() => {
    if (reduceMotion) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <>
      <div aria-hidden="true" className="cinema-grain pointer-events-none fixed inset-0 z-[5]" />
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed top-0 left-0 z-0 hidden h-[500px] w-[500px] rounded-full bg-accent/[0.08] blur-[120px] dark:mix-blend-screen md:block"
      />
    </>
  );
}

export function PageEffects() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
    </>
  );
}
