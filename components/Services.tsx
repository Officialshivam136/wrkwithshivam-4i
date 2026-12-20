'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ServiceGraphic } from '@/components/ui/ServiceGraphic';
import { services } from '@/data/services';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const icons: Record<string, React.ReactNode> = {
  layers: (
    <>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
    </>
  ),
  zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
};

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-bg-primary">
      <Container className="max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="What we build"
          description="Four ways we can help, from a first website to a full product."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {services.map((service) => (
            <motion.div key={service.number} variants={fadeInUp} className="h-full">
              <SpotlightCard className="bg-bg-secondary hover:border-border-light">
                <div className="relative z-10 flex h-full flex-col p-6 sm:p-8">

                  <div className="relative mb-6">
                    <ServiceGraphic kind={service.icon} />
                  </div>

                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-light bg-bg-elevated text-text-primary">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5"
                          aria-hidden="true"
                        >
                          {icons[service.icon]}
                        </svg>
                      </div>
                      <h3 className="font-heading text-xl font-medium text-text-primary sm:text-2xl">
                        {service.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-text-tertiary tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <p className="relative mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                    {service.description}
                  </p>

                  <ul className="relative mt-6 grid gap-x-6 gap-y-2.5 border-t border-border pt-5 sm:grid-cols-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="relative mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-medium text-text-primary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    Discuss this project <span aria-hidden="true">→</span>
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
