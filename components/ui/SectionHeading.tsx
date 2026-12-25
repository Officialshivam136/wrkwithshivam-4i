'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, description, className, align = 'left' }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={cn(
        'mb-10 md:mb-14',
        align === 'center' && 'text-center',
        className
      )}
    >
      {eyebrow && (
        <div className={cn(
          'flex items-center gap-3 mb-4',
          align === 'center' && 'justify-center'
        )}>
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] font-normal leading-[0.94] tracking-[0.02em] text-text-primary uppercase">
        {title}
      </h2>
      {description && (
        <p className={cn(
          'mt-4 max-w-2xl text-base text-text-secondary leading-relaxed',
          align === 'center' && 'mx-auto'
        )}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
