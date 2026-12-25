'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { HeroBooks } from '@/components/HeroBooks';
import { HeroLetter } from '@/components/HeroLetter';
import { CardContainer, CardBody, CardItem } from '@/components/3d/Card3D';
import { BackgroundBeams } from '@/components/3d/BackgroundBeams';
import { Marquee3D } from '@/components/3d/Marquee3D';
import { siteConfig } from '@/data/site';
import { withBase } from '@/lib/runtime';

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="portfolio-hero relative isolate overflow-hidden border-b border-border"
    >
      {/* Subtle Aceternity Background Beams blending into the live WebGL 3D scene */}
      <BackgroundBeams className="opacity-45" />

      {/* Opening Shot — Full-viewport cinematic frame revealing the live 3D sculpture behind */}
      <Container className="relative flex min-h-[100svh] flex-col justify-center pb-14 pt-24 sm:pt-28">
        {/* Top film slate bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 font-mono text-[10px] tracking-[0.16em] text-text-tertiary uppercase sm:mb-10 sm:text-[11px]"
        >
          <span className="inline-flex items-center gap-2 text-text-secondary">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(255,207,122,0.75)]" />
            Available for new projects · Ch. 01
          </span>
          <span className="tabular-nums">Bijnor, India · 29.37°N 78.13°E</span>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-12">
          {/* Left: monumental kinetic cinema typography */}
          <div className="min-w-0 [perspective:1000px]">
            <h1
              id="hero-title"
              className="font-display text-[clamp(4.4rem,13.5vw,11rem)] leading-[0.86] tracking-[0.01em] text-text-primary uppercase"
            >
              <span className="portfolio-blur-in block">Shivam</span>
              <span className="portfolio-blur-in portfolio-blur-delay block">
                <span className="text-gradient">Singh</span>
                <span className="ml-3 font-serif text-[0.42em] font-normal italic lowercase tracking-normal text-text-secondary align-baseline">
                  / 3d &amp; ai
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-heading text-lg font-medium leading-snug text-text-primary sm:text-2xl">
              Full-stack developer &amp; AI engineer at{' '}
              <span className="font-serif text-[1.15em] italic font-normal text-accent">
                {siteConfig.company.name}
              </span>
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base">
              I engineer AI-native products, agentic workflows, and modern web platforms built for what&apos;s next — scroll to direct the 3D scene.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#work" size="lg" className="gap-2 rounded-full px-6" data-cursor="VIEW">
                Explore selected work <span aria-hidden="true">↓</span>
              </Button>
              <Button
                href="#contact"
                variant="secondary"
                size="lg"
                className="glass-3d rounded-full px-6"
              >
                Start a project
              </Button>
            </div>
          </div>

          {/* Right: Floating glassmorphic 3D portrait frame (Aceternity 3D Card Effect) */}
          <div className="mx-auto w-full max-w-[23rem] lg:ml-auto lg:mr-0">
            <CardContainer maxTilt={11} cursorLabel="3D">
              <CardBody className="glass-3d rounded-[1.75rem] p-2.5">
                <CardItem translateZ={36} className="w-full">
                  <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0b0d14]">
                    <Image
                      src={withBase('/shivam-singh.jpg')}
                      alt="Portrait of Shivam Singh"
                      fill
                      priority
                      unoptimized
                      sizes="(min-width: 1024px) 368px, 340px"
                      className="object-cover object-[center_24%]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060a]/75 via-transparent to-transparent"
                    />
                    <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.1em] text-white/85 uppercase">
                      <span>Director &amp; Builder</span>
                      <span className="text-[#ffcf7a]">WebGL · AI</span>
                    </div>
                  </div>
                </CardItem>
                <CardItem
                  translateZ={22}
                  className="mt-2.5 flex items-center justify-between px-2 pb-1 font-mono text-[11px] text-text-secondary"
                >
                  <span className="font-medium text-text-primary">Shivam Singh</span>
                  <span className="text-text-tertiary">Scroll ↓</span>
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        </div>

        {/* Bottom cinema scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-4 font-mono text-[10px] tracking-[0.18em] text-text-tertiary uppercase"
        >
          <span>Real-time WebGL 3D Scene</span>
          <span className="inline-flex items-center gap-2 text-accent">
            <span className="inline-block h-px w-8 bg-accent/60" />
            Scroll to direct
          </span>
        </motion.div>
      </Container>

      {/* Secondary Showcase: Interactive Letter + 3D Hardcover Book Shelf */}
      <Container className="border-t border-border py-14 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div className="glass-3d rounded-2xl p-1">
            <HeroLetter />
          </div>
          <HeroBooks />
        </div>

        {/* Aceternity 3D Perspective Marquee of real shipped work */}
        <div className="mt-14 sm:mt-16">
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-text-tertiary uppercase">
            <span>3D Viewport · Recent Ships</span>
            <span className="text-accent">Live Perspective</span>
          </div>
          <Marquee3D />
        </div>
      </Container>
    </section>
  );
}
