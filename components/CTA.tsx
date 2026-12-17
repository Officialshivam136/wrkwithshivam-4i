'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site';

export function CTA() {
  return (
    <section className="py-24 md:py-32 bg-bg-primary relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/[0.04] rounded-full blur-[100px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-light to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-light to-transparent" />
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#101f38] px-6 py-12 text-center text-[#eff6ff] shadow-2xl sm:px-12 md:py-20"
        >
          <div aria-hidden="true" className="portfolio-hero-dots pointer-events-none absolute inset-0" />
          <h2 className="relative font-heading text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl">
            Have an Idea?<br />
            Let&apos;s Build It.
          </h2>
          <p className="relative mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#b8cbea] md:text-lg">
            Tell me what you&apos;re trying to build. I&apos;ll figure out the right
            approach to turn your idea into a working product.
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button variant="primary" size="lg" href="#contact">
              Start a Project
            </Button>
            <Button variant="secondary" size="lg" className="border-white/25 text-white hover:text-white" href={`mailto:${siteConfig.email}`}>
              Email Me
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
