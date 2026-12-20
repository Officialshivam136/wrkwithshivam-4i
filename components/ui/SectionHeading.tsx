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
          <span aria-hidden="true" className="h-px w-6 bg-accent" />
          <p className="font-mono text-xs font-medium text-text-secondary">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="font-heading text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.04em] text-text-primary">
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
