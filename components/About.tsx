'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { slideInLeft, slideInRight } from '@/lib/animations';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/data/site';
import { withBase } from '@/lib/runtime';

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-bg-primary overflow-hidden">
      <Container className="max-w-7xl">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column: Text */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col"
          >
            <motion.h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.035em] text-text-primary leading-[1.08]">
              <span className="block">Turning ideas into</span>
              <span className="block">production-ready <span className="text-accent">products</span></span>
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

          {/* Right Column: Photo */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex justify-center mt-12 lg:mt-0"
          >
            <div className="relative rounded-2xl border border-border-light bg-bg-secondary p-2">
              <div className="overflow-hidden rounded-xl bg-bg-elevated">
                <img
                  src={withBase('/shivam-singh.jpg')}
                  alt="Shivam Singh — Full-Stack Developer"
                  className="w-[300px] h-[360px] sm:w-[360px] sm:h-[440px] object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1">
                <p className="font-heading font-medium text-text-primary text-sm">{siteConfig.company.name}</p>
                <p className="font-mono text-xs text-text-tertiary">AI Engineer</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
