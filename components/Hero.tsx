import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { HeroBooks } from '@/components/HeroBooks';
import { HeroLetter } from '@/components/HeroLetter';
import { siteConfig } from '@/data/site';
import { withBase } from '@/lib/runtime';

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="portfolio-hero border-b border-border bg-bg-primary">
      <Container className="pb-12 pt-28 sm:pb-16 sm:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.82fr] lg:gap-16">
          <div className="min-w-0">
            <p className="mb-6 inline-flex items-center gap-2 rounded-md border border-border-light bg-bg-secondary px-3 py-1.5 font-mono text-xs text-text-secondary">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
              Available for new projects
            </p>
            <h1 id="hero-title" className="font-heading text-[clamp(3.25rem,9vw,7.5rem)] font-medium leading-[0.94] tracking-[-0.045em] text-text-primary">
              <span className="portfolio-blur-in block">Shivam</span>
              <span className="portfolio-blur-in portfolio-blur-delay block text-accent">Singh</span>
            </h1>
            <p className="mt-6 max-w-xl font-heading text-xl font-normal leading-snug text-text-primary sm:text-2xl">
              Full-stack developer and AI engineer at {siteConfig.company.name}
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base">
              I engineer AI-native products, agentic workflows, and modern web platforms built for what&apos;s next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#work" size="lg" className="gap-2">
                View my work <span aria-hidden="true">↓</span>
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                Start a project
              </Button>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[24rem] overflow-hidden rounded-2xl border border-border-light bg-bg-secondary p-2 lg:max-w-none">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-bg-elevated">
              <Image
                src={withBase('/shivam-singh.jpg')}
                alt="Portrait of Shivam Singh"
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) 40vw, 384px"
                className="object-cover object-[center_26%]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-3 font-mono text-xs text-text-secondary">
              <span>Shivam Singh</span>
              <span className="text-text-tertiary">Bijnor, India</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-12 grid items-center gap-8 border-t border-border pt-10 sm:mt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <HeroLetter />
          <HeroBooks />
        </div>
      </Container>
    </section>
  );
}
