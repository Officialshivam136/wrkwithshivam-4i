'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import { BookingModal } from '@/components/BookingModal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const groups = [
  { title: 'Explore', links: siteConfig.navItems.slice(0, 2) },
  { title: 'Background', links: siteConfig.navItems.slice(2, 4) },
  { title: 'Get in touch', links: siteConfig.navItems.slice(4) },
];
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

// The expanding groups and spring entrance are adapted from React Bits Card Nav.
// https://reactbits.dev/components/card-nav
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      trigger.current?.focus();
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [menuOpen]);

  function bookCall() {
    setMenuOpen(false);
    setBookingOpen(true);
  }

  return (
    <>
      <header ref={header} className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg-primary/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" onClick={() => setMenuOpen(false)} className={`inline-flex shrink-0 items-center gap-2.5 rounded-md font-heading text-base font-medium tracking-tight text-text-primary ${focus}`}>
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              {siteConfig.logo}
            </Link>

            <nav aria-label="Quick navigation" className="hidden items-center gap-1 lg:flex">
              {siteConfig.navItems.slice(0, 4).map(({ href, label }) => (
                <Link key={href} href={`/${href}`} onClick={() => setMenuOpen(false)} className={`rounded-lg px-3.5 py-2 text-sm text-text-secondary transition-colors hover:bg-bg-elevated hover:text-text-primary ${focus}`}>
                  {label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle className="size-9" />
              <button ref={trigger} type="button" aria-controls="portfolio-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className={`inline-flex h-9 items-center gap-2 rounded-lg border border-border-light px-3 text-sm font-medium text-text-primary transition-colors hover:bg-bg-elevated ${focus}`}>
                {menuOpen ? 'Close' : 'Menu'}
                <span className="w-3 text-center text-text-tertiary" aria-hidden="true">{menuOpen ? '−' : '+'}</span>
              </button>
              <button type="button" onClick={bookCall} className={`hidden h-9 items-center rounded-lg bg-[var(--btn-primary-bg)] px-4 text-sm font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)] md:inline-flex ${focus}`}>
                Book a call
              </button>
            </div>
          </div>

          <nav id="portfolio-menu" aria-label="Portfolio navigation" hidden={!menuOpen}>
            {menuOpen && (
              <div className="grid max-h-[calc(100dvh-5rem)] gap-3 overflow-y-auto border-t border-border py-4 sm:grid-cols-3">
                {groups.map(({ title, links }, index) => (
                  <motion.div key={title} initial={reduceMotion ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }} className="rounded-xl border border-border bg-bg-secondary p-4">
                    <p className="mb-2 px-2 font-mono text-xs text-text-tertiary">{title}</p>
                    {links.map(({ href, label }) => (
                      <Link key={href} href={`/${href}`} onClick={() => setMenuOpen(false)} className={`flex min-h-10 items-center justify-between rounded-lg px-2 text-sm font-medium text-text-primary transition-colors hover:bg-bg-elevated ${focus}`}>
                        {label}<span aria-hidden="true" className="text-text-tertiary">↗</span>
                      </Link>
                    ))}
                    {index === groups.length - 1 && (
                      <button onClick={bookCall} type="button" className={`flex min-h-10 w-full items-center justify-between rounded-lg px-2 text-sm font-medium text-text-primary transition-colors hover:bg-bg-elevated ${focus}`}>
                        Book a call<span aria-hidden="true" className="text-accent">↗</span>
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </nav>
        </div>
      </header>
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
