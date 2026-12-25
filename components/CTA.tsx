'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site';

import { BackgroundBeams } from '@/components/3d/BackgroundBeams';
import { PinContainer } from '@/components/3d/Pin3D';

export function CTA() {
  return (
    <section className="relative py-20 md:py-28 border-t border-border">
      <Container>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="glass-3d relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 md:py-24"
        >
          <BackgroundBeams className="opacity-65" />
          <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4">
            Ch. 09 · That&apos;s a wrap
          </p>
          <h2 className="relative font-display text-5xl font-normal leading-[0.92] tracking-[0.02em] text-text-primary uppercase sm:text-6xl md:text-7xl">
            Have an idea? <span className="font-serif italic lowercase text-accent">Let&apos;s build it</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Tell me what you&apos;re trying to build. I&apos;ll help map out the right
            3D, AI, and engineering approach to ship it fast.
          </p>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PinContainer title="Start Project ↗" href="#contact">
              <span className="inline-flex h-12 items-center rounded-full bg-[var(--btn-primary-bg)] px-7 text-sm font-semibold tracking-wide text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]">
                Start a project
              </span>
            </PinContainer>
            <Button variant="secondary" size="lg" className="glass-3d rounded-full px-7" href={`mailto:${siteConfig.email}`}>
              Email me
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
