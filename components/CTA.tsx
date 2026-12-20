'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site';

export function CTA() {
  return (
    <section className="py-20 md:py-28 bg-bg-primary border-t border-border">
      <Container>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="rounded-2xl border border-border-light bg-bg-secondary px-6 py-14 text-center sm:px-12 md:py-20"
        >
          <p className="font-mono text-xs text-accent mb-4">Start a conversation</p>
          <h2 className="font-heading text-3xl font-medium leading-[1.06] tracking-[-0.04em] text-text-primary sm:text-5xl md:text-6xl">
            Have an idea? Let&apos;s build it
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Tell me what you&apos;re trying to build. I&apos;ll help map out the right
            approach to turn it into a working product.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="primary" size="lg" href="#contact">
              Start a project
            </Button>
            <Button variant="secondary" size="lg" href={`mailto:${siteConfig.email}`}>
              Email me
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
