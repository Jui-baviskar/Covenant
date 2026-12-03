'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef, type MouseEvent } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { Divider } from '@/components/ui/Divider';
import { GoldButton } from '@/components/ui/GoldButton';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { siteContent } from '@/data/content';
import { useIsMobile } from '@/hooks/useIsMobile';
import { COVENANT_EASE, MOTION_DURATION } from '@/lib/motion';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const { scrollToSection } = useSmoothScroll();
  const { hero } = siteContent;

  const handleCtaClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    window.history.replaceState(null, '', hero.ctaHref);
    scrollToSection('products');
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const disableHeavyMotion = Boolean(prefersReducedMotion) || isMobile;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] scroll-mt-[58px] flex-col justify-between overflow-hidden bg-ink-900 pt-[58px] md:scroll-mt-16 md:pt-16 lg:min-h-screen lg:scroll-mt-20 lg:pt-20"
    >
      {/* Background / Right-bleeding Cargo Ship Visual */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="relative h-full w-full will-change-transform lg:ml-[24%] lg:w-[76%]"
          style={disableHeavyMotion ? undefined : { y: parallaxY }}
        >
          <motion.div
            className="relative h-full w-full transform-gpu will-change-transform"
            initial={disableHeavyMotion ? undefined : { scale: 1.08 }}
            animate={disableHeavyMotion ? undefined : { scale: 1 }}
            transition={{
              duration: 1.8,
              ease: COVENANT_EASE,
            }}
          >
            <Image
              src={hero.imageSrc}
              alt={hero.imageAlt}
              fill
              priority
              quality={95}
              sizes="(max-width: 1024px) 100vw, 76vw"
              className="object-cover object-[76%_center] lg:object-right"
            />
          </motion.div>
        </motion.div>

        {/* Directional dark blends so the left canvas stays seamless while keeping the ship sharp */}
        <div aria-hidden="true" className="absolute inset-0 bg-ink-900/45 md:hidden" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-hero-mobile-fade lg:bg-hero-vignette"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-hero-bottom-fade" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1320px] px-5 pb-24 pt-12 md:px-8 md:py-24 lg:px-14 lg:py-16">
        <div className="max-w-xl">
          <SectionLabel text={hero.label} trigger="mount" delay={0.05} />

          <RevealText
            as="h1"
            lines={hero.headlineLines}
            trigger="mount"
            baseDelay={0.14}
            stagger={0.09}
            withOpacity={false}
            className="mt-5 text-[clamp(2.25rem,8vw,2.5rem)] leading-[1.08] tracking-[-0.015em] [text-wrap:balance] md:mt-6 lg:text-display-hero"
          />

          <Reveal trigger="mount" delay={0.32} duration={MOTION_DURATION.fast} yOffset={12}>
            <p className="mt-5 max-w-[385px] font-sans text-[15px] leading-[1.6] text-muted sm:text-base lg:mt-6 lg:text-body-fluid">
              <span className="md:hidden">{hero.shortText ?? hero.subtext}</span>
              <span className="hidden md:inline">{hero.subtext}</span>
            </p>
          </Reveal>

          <Reveal
            trigger="mount"
            delay={0.42}
            duration={MOTION_DURATION.fast}
            yOffset={12}
            className="mt-7 md:mt-9"
          >
            <GoldButton
              href={hero.ctaHref}
              onClick={handleCtaClick}
              wrapperClassName="w-full md:w-auto"
              className="min-h-[48px] w-full md:w-auto"
            >
              {hero.ctaLabel}
            </GoldButton>
          </Reveal>
        </div>
      </div>

      {/* Bottom Hairline (hidden on mobile to reduce lower-fold clutter) */}
      <div className="relative z-10 mx-auto hidden w-full max-w-[1320px] px-5 pb-8 md:block md:px-8 lg:px-14">
        <Divider trigger="mount" delay={0.55} />
      </div>
    </section>
  );
}
