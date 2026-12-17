import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { HeroBooks } from '@/components/HeroBooks';
import { HeroLetter } from '@/components/HeroLetter';
import { siteConfig } from '@/data/site';
import { withBase } from '@/lib/runtime';

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="portfolio-hero relative isolate overflow-hidden border-b border-border bg-bg-primary">
      <div aria-hidden="true" className="portfolio-hero-dots pointer-events-none absolute inset-0 -z-10" />
      <Container className="pb-8 pt-29 sm:pb-12 sm:pt-36">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[1.05fr_0.8fr] lg:gap-16">
          <div className="min-w-0">
            <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-border-light bg-bg-primary/75 px-3 py-1.5 text-xs font-medium text-text-primary">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
              Available for new projects
            </p>
            {/* Staggered soft-focus reveal adapted from React Bits Blur Text. */}
            <h1 id="hero-title" className="font-heading text-[clamp(3.55rem,10.8vw,9rem)] font-bold leading-[0.84] tracking-[-0.075em]">
              <span className="portfolio-blur-in block">Shivam</span>{' '}
              <span className="portfolio-blur-in portfolio-blur-delay text-gradient block">Singh.</span>
            </h1>
            <p className="mt-7 max-w-xl font-heading text-xl font-semibold leading-snug sm:text-2xl">
              Full-stack developer and AI engineer at {siteConfig.company.name}.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base">
              I build websites, SaaS products, and AI automations for startups and businesses.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#work" size="lg" className="gap-2 px-3.5 py-3 text-sm sm:px-7 sm:py-4 sm:text-base">
                View my work <span aria-hidden="true">↓</span>
              </Button>
              <Button href="#contact" variant="secondary" size="lg" className="bg-bg-primary/65 px-3.5 py-3 text-sm sm:px-7 sm:py-4 sm:text-base">
                Start a project
              </Button>
            </div>
          </div>

          <figure className="portfolio-portrait relative mx-auto w-full max-w-[25rem] overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#101f38] p-2.5 shadow-[0_26px_65px_-30px_#071425b0] lg:max-w-none lg:rotate-2">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[1.25rem] bg-[#a4b0c5]">
              <Image src={withBase('/shivam-singh.jpg')} alt="Portrait of Shivam Singh" fill priority unoptimized sizes="(min-width: 1024px) 42vw, 400px" className="object-cover object-[center_28%]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091322]/40 via-transparent to-transparent" />
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-2 py-2.5 text-xs font-medium text-[#e0eaff] sm:px-3">
              <span>Shivam Singh</span>
              <span className="text-[#a9bbd4]">Bijnor, India</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-11 grid items-center gap-6 border-t border-border-light pt-8 sm:mt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <HeroLetter />
          <HeroBooks />
        </div>
      </Container>
    </section>
  );
}
