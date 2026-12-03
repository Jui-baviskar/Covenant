'use client';

import { ArrowUp } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';
import { FooterLinkColumn } from '@/components/layout/FooterLinkColumn';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { WaveDivider } from '@/components/ui/WaveDivider';
import { siteContent } from '@/data/content';
import { COVENANT_EASE } from '@/lib/motion';

const FOOTER_VIEWPORT = { once: true, amount: 0.2 } as const;

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();
  const { scrollToSection, scrollToTop } = useSmoothScroll();
  const isHome = pathname === '/';

  const { brand, footer } = siteContent;
  const currentYear = new Date().getFullYear();
  const copyrightText = footer.copyrightTemplate.replace('{year}', String(currentYear));

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    if (!isHome) {
      router.push('/#home');
      return;
    }
    window.history.replaceState(null, '', '#home');
    scrollToSection('home');
  };

  const handleBackToTop = (): void => {
    if (isHome) {
      window.history.replaceState(null, '', '#home');
    }
    scrollToTop();
  };

  return (
    <footer
      className="relative overflow-hidden text-primary"
      style={{
        background: 'linear-gradient(135deg, #0B1416 0%, #101C1E 50%, #1A2A2A 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px w-full"
        style={{ backgroundColor: 'rgba(184, 146, 58, 0.35)' }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 52% 82% at 94% 62%, rgba(184, 146, 58, 0.25) 0%, rgba(143, 111, 38, 0.11) 46%, rgba(11, 20, 22, 0) 76%)',
        }}
      />

      <WaveDivider
        animateDraw
        viewportAmount={0.2}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 opacity-15 md:opacity-35 lg:opacity-55"
        svgClassName="h-24 w-full sm:h-28 md:h-36"
      />

      <div
        className="relative z-10 mx-auto max-w-[1320px] px-5 pt-16 md:px-8 md:pt-16 lg:px-14"
        style={{ paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FOOTER_VIEWPORT}
            transition={{ duration: 0.75, ease: COVENANT_EASE }}
            className="lg:col-span-5"
          >
            <a
              href={isHome ? '#home' : '/#home'}
              onClick={handleBrandClick}
              className="group inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-900"
            >
              <span className="block font-serif text-[30px] font-normal leading-none tracking-[-0.01em] text-primary transition-colors duration-300 group-hover:text-gold-300">
                {footer.brandWordmark}
              </span>
              <span className="mt-2 block font-sans text-[9px] font-medium uppercase tracking-[0.26em] text-muted">
                {brand.tagline}
              </span>
            </a>

            <div className="mt-6 max-w-[36ch] space-y-1 font-sans text-[14px] leading-[1.6] text-white/85">
              {footer.statementLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:gap-10 lg:col-span-6 lg:col-start-7 lg:gap-12">
            <FooterLinkColumn
              ariaLabel={footer.companyNavLabel}
              items={footer.companyLinks}
              baseDelay={0.14}
            />
            <FooterLinkColumn
              ariaLabel={footer.resourcesNavLabel}
              items={footer.resourcesLinks}
              baseDelay={0.22}
            />
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
          viewport={FOOTER_VIEWPORT}
          transition={{ duration: 0.85, delay: 0.44, ease: COVENANT_EASE }}
          className="mt-12 h-px w-full origin-left md:mt-16"
          style={{ backgroundColor: 'rgba(232, 200, 117, 0.25)' }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={FOOTER_VIEWPORT}
          transition={{ duration: 0.75, delay: 0.54, ease: COVENANT_EASE }}
          className="flex flex-col items-center gap-2 py-5 text-center font-sans text-[14px] text-[#D1CCC0] md:grid md:grid-cols-3 md:gap-4 md:text-left lg:text-[12px]"
        >
          <nav
            aria-label={footer.legalNavLabel}
            className="order-1 flex flex-wrap items-center justify-center gap-6 md:order-2 md:justify-self-center"
          >
            {footer.legalLinks.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="inline-flex min-h-[44px] items-center transition-colors duration-300 hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-900 md:min-h-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="order-2 md:order-1 md:justify-self-start">{copyrightText}</p>

          <div className="order-3 md:justify-self-end">
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label={footer.backToTopAriaLabel}
              className="group inline-flex min-h-[44px] items-center gap-2 transition-colors duration-300 hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-900 md:min-h-0"
            >
              <span>{footer.backToTopLabel}</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-[3px] motion-reduce:group-hover:translate-y-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
