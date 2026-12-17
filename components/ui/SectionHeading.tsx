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
          'flex items-center gap-3 mb-5',
          align === 'center' && 'justify-center'
        )}>
          <span aria-hidden="true" className="h-px w-7 bg-gradient-to-r from-accent to-emerald-400" />
          <p className="text-xs font-semibold tracking-[0.17em] uppercase text-text-secondary">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="font-heading text-[clamp(2.1rem,5.8vw,4.55rem)] font-bold leading-[1.02] tracking-[-0.055em] text-text-primary">
        {title}
      </h2>
      {description && (
        <p className={cn(
          'mt-4 max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed',
          align === 'center' && 'mx-auto'
        )}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
