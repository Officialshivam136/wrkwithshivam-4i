'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { slideInLeft, slideInRight } from '@/lib/animations';
import { CardContainer, CardBody, CardItem } from '@/components/3d/Card3D';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/data/site';
import { withBase } from '@/lib/runtime';

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden">
      <Container className="max-w-7xl">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column: Text */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="glass-3d rounded-3xl p-7 sm:p-10 flex flex-col"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-4">
              Ch. 05 · The Director
            </p>
            <motion.h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal tracking-[0.02em] text-text-primary leading-[0.94] uppercase">
              <span className="block">Turning ideas into</span>
              <span className="block">production-ready <span className="font-serif italic lowercase text-accent">products</span></span>
            </motion.h2>

            <p className="mt-6 text-text-secondary text-base sm:text-lg leading-relaxed">
              I&apos;m Shivam Singh — a Computer Science Engineer, full-stack
              developer and an AI Engineer at{' '}
              <span className="text-text-primary font-medium">{siteConfig.company.name}</span>,
              {' '}{siteConfig.company.location.split(',')[0]}. I specialize in modern web
              applications, SaaS products, AI automations and AI-powered systems.
            </p>

            <p className="mt-4 text-text-secondary leading-relaxed">
              I partner with startups and businesses to take ideas from concept
              to production — delivering clean code, scalable architecture and
              real business value.
            </p>

            <div className="mt-8">
              <h3 className="font-mono text-xs text-accent mb-4">
                Education
              </h3>
              <div className="border-l border-border-light pl-4 mb-4">
                <h4 className="font-medium text-text-primary">B.Tech in Computer Science Engineering</h4>
                <p className="text-sm text-text-secondary">Ajay Kumar Garg Engineering College, Ghaziabad</p>
              </div>
              <div className="border-l border-border-light pl-4 mb-4">
                <h4 className="font-medium text-text-primary">Diploma in Computer Science</h4>
                <p className="text-sm text-text-secondary">Government Polytechnic</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Photo Card */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex justify-center mt-12 lg:mt-0"
          >
            <div className="w-full max-w-[380px]">
              <CardContainer maxTilt={10} cursorLabel="BIJNOR">
                <CardBody className="glass-3d rounded-3xl p-2.5">
                  <CardItem translateZ={36}>
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080a10]">
                      <img
                        src={withBase('/shivam-singh.jpg')}
                        alt="Shivam Singh — Full-Stack Developer"
                        className="w-full h-[360px] sm:h-[440px] object-cover object-top"
                      />
                    </div>
                  </CardItem>
                  <CardItem translateZ={22} className="flex items-center justify-between px-2 pt-3 pb-1">
                    <p className="font-heading font-medium text-text-primary text-sm">{siteConfig.company.name}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">AI Engineer</p>
                  </CardItem>
                </CardBody>
              </CardContainer>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
