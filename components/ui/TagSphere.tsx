'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface SphereTag {
  label: string;
  group: string;
}

interface TagSphereProps {
  tags: SphereTag[];
  /** Tags in this group are highlighted; null highlights everything. */
  activeGroup: string | null;
  paused: boolean;
  className?: string;
}

type Vec = [number, number, number];

/** Evenly spread points on a unit sphere. */
function fibonacciSphere(count: number): Vec[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return [Math.cos(theta) * r, y, Math.sin(theta) * r];
  });
}

/** A globe of words that spins on its own and can be dragged around. */
export function TagSphere({ tags, activeGroup, paused, className }: TagSphereProps) {
  const container = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const pausedRef = useRef(paused);
  const basePoints = useMemo(() => fibonacciSphere(tags.length), [tags.length]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = container.current;
    if (!el) return;

    const points = basePoints.map((p) => [...p] as Vec);
    const idleSpeed = 0.36;
    let yawSpeed = idleSpeed;
    let pitchSpeed = 0;
    let radius = el.clientWidth * 0.35;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;
    let lastMove = 0;
    let lastFrame = 0;
    let visible = true;
    let frame = 0;

    const draw = (yaw = 0, pitch = 0) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      points.forEach((p, i) => {
        const x1 = p[0] * cosY + p[2] * sinY;
        const z1 = -p[0] * sinY + p[2] * cosY;
        const y1 = p[1] * cosX - z1 * sinX;
        const z2 = p[1] * sinX + z1 * cosX;
        p[0] = x1;
        p[1] = y1;
        p[2] = z2;

        const node = items.current[i];
        if (!node) return;
        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        const perspective = 1 / (1.15 - z2 * 0.24);
        node.style.transform = `translate(-50%, -50%) translate3d(${(x1 * radius * perspective).toFixed(1)}px, ${(y1 * radius * perspective).toFixed(1)}px, 0) scale(${perspective.toFixed(3)})`;
        node.style.setProperty('--tag-depth', (0.28 + depth * 0.72).toFixed(2));
        node.style.setProperty('--tag-layer', String(Math.round(depth * 100)));
      });
    };

    const tick = (now: number) => {
      const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.032) : 0;
      lastFrame = now;
      if (pointerId === null && !pausedRef.current) {
        const drift = Math.sign(yawSpeed || 1) * idleSpeed;
        const ease = 1 - Math.exp(-3.8 * dt);
        yawSpeed += (drift - yawSpeed) * ease;
        pitchSpeed *= 1 - ease;
        draw(yawSpeed * dt, pitchSpeed * dt);
      }
      frame = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || pointerId !== null) return;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMove = e.timeStamp;
      yawSpeed = 0;
      pitchSpeed = 0;
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      const yaw = (e.clientX - lastX) * 0.008;
      const pitch = (lastY - e.clientY) * 0.008;
      const seconds = Math.max(0.008, (e.timeStamp - lastMove) / 1000);
      yawSpeed = Math.max(-4, Math.min(4, yaw / seconds));
      pitchSpeed = Math.max(-3, Math.min(3, pitch / seconds));
      lastX = e.clientX;
      lastY = e.clientY;
      lastMove = e.timeStamp;
      draw(yaw, pitch);
    };
    const onUp = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      if (e.type !== 'pointerup' || e.timeStamp - lastMove > 90) {
        yawSpeed = idleSpeed;
        pitchSpeed = 0;
      }
    };

    const resize = new ResizeObserver(() => {
      radius = el.clientWidth * 0.35;
      draw();
    });
    resize.observe(el);

    // Only animate while the sphere is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(frame);
        lastFrame = 0;
      } else if (!wasVisible && !reduceMotion) {
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('lostpointercapture', onUp);
    draw(-0.3, 0.24);
    el.dataset.ready = 'true';
    if (!reduceMotion) frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('lostpointercapture', onUp);
    };
  }, [basePoints, reduceMotion]);

  return (
    <div
      ref={container}
      aria-hidden="true"
      data-paused={paused}
      className={cn(
        'stack-globe relative isolate aspect-square w-full select-none cursor-grab active:cursor-grabbing touch-pan-y',
        className
      )}
    >
      <div className="stack-globe-core pointer-events-none absolute inset-[13%] rounded-full" />
      <div className="stack-orbit pointer-events-none absolute inset-x-[6%] inset-y-[34%] rotate-[-24deg] rounded-[50%]" />
      <div className="stack-orbit stack-orbit-cross pointer-events-none absolute inset-x-[6%] inset-y-[34%] rotate-[32deg] rounded-[50%]" />

      {tags.map((tag, i) => {
        const lit = !activeGroup || tag.group === activeGroup;
        return (
          <span
            key={tag.label}
            ref={(node) => {
              items.current[i] = node;
            }}
            data-highlight={activeGroup ? (lit ? 'on' : 'off') : 'all'}
            className="stack-globe-tag pointer-events-none absolute left-1/2 top-1/2"
          >
            <span
              className={cn(
                'block whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold transition-[color,border-color,background-color,box-shadow] duration-300 sm:px-3.5 sm:py-1.5 sm:text-sm',
                lit
                  ? 'border-accent/55 bg-bg-elevated/90 text-text-primary shadow-[0_0_18px_rgba(255,207,122,0.3)]'
                  : 'border-border bg-bg-primary/60 text-text-tertiary'
              )}
            >
              {tag.label}
            </span>
          </span>
        );
      })}
    </div>
  );
}
