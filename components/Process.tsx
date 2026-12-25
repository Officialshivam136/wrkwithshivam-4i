'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const steps = [
  { number: '01', title: 'Discover', description: 'Understand the business, users, and requirements.' },
  { number: '02', title: 'Design', description: 'Plan the experience, architecture, and product flow.' },
  { number: '03', title: 'Build', description: 'Develop, integrate, test, and iterate.' },
  { number: '04', title: 'Launch', description: 'Deploy, monitor, and improve.' },
];

export function Process() {
  const track = useRef<HTMLDivElement>(null);
  // The connecting line fills in as the section scrolls through the screen.
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 85%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="process" className="relative py-20 md:py-28">
      <Container className="max-w-7xl">
        <SectionHeading eyebrow="Ch. 04 · Process" title="From idea to production" />

        <div ref={track} className="mt-14 md:mt-20 relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-5 left-[12.5%] right-[12.5%] h-px bg-border" />
          <motion.div
            style={{ scaleX: progress }}
            className="hidden md:block absolute top-5 left-[12.5%] right-[12.5%] h-px origin-left bg-accent"
          />
          {/* Mobile connecting line */}
          <div className="md:hidden absolute top-5 bottom-5 left-5 w-px bg-border" />
          <motion.div
            style={{ scaleY: progress }}
            className="md:hidden absolute top-5 bottom-5 left-5 w-px origin-top bg-accent"
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeInUp}
                className="group flex flex-row md:flex-col items-start md:items-center gap-5 md:gap-0"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-border-light bg-bg-primary flex items-center justify-center text-text-primary font-mono font-medium text-xs tabular-nums transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
                  {step.number}
                </div>

                <div className="md:text-center md:mt-5 flex flex-col md:items-center pt-1.5 md:pt-0">
                  <h3 className="font-heading font-medium text-lg text-text-primary">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm mt-1.5 leading-relaxed md:max-w-[200px]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
