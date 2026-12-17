'use client';

import type { PointerEvent, ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Pointer tracking adapted from React Bits Spotlight Card.
// https://reactbits.dev/components/spotlight-card
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  function moveSpotlight(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
  }

  return (
    <article
      onPointerEnter={moveSpotlight}
      onPointerMove={moveSpotlight}
      className={cn('work-spotlight-card group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-border-light bg-bg-primary shadow-sm transition-colors focus-within:border-accent hover:border-accent/50', className)}
    >
      {children}
    </article>
  );
}
