'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CardContainer, CardBody, CardItem } from '@/components/3d/Card3D';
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
    <section id="services" className="relative py-20 md:py-28">
      <Container className="max-w-7xl">
        <SectionHeading
          eyebrow="Ch. 03 · Services"
          title="What we build"
          description="Four ways we turn ambitious ideas into shipped products."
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
              <CardContainer maxTilt={7} cursorLabel={service.number}>
                <CardBody className="glass-3d flex flex-col rounded-2xl p-6 sm:p-8 transition-colors hover:border-accent/45">
                  <CardItem translateZ={30} className="relative mb-6">
                    <ServiceGraphic kind={service.icon} />
                  </CardItem>

                  <CardItem translateZ={22} className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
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
                      <h3 className="font-display text-2xl font-normal tracking-[0.02em] text-text-primary uppercase sm:text-[1.9rem]">
                        {service.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-accent tabular-nums">
                      {service.number}
                    </span>
                  </CardItem>

                  <CardItem translateZ={16}>
                    <p className="relative mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {service.description}
                    </p>
                  </CardItem>

                  <CardItem translateZ={12} className="mt-6">
                    <ul className="relative grid gap-x-6 gap-y-2.5 border-t border-border pt-5 sm:grid-cols-2">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-text-secondary">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardItem>

                  <CardItem translateZ={24} className="mt-auto pt-6">
                    <a
                      href="#contact"
                      data-cursor="CHAT"
                      className="relative inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.1em] text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      Discuss this project <span aria-hidden="true">→</span>
                    </a>
                  </CardItem>
                </CardBody>
              </CardContainer>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
