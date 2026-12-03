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
import { COVENANT_EASE, MOTION_DURATION } from '@/lib/motion';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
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

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] scroll-mt-20 flex-col justify-between overflow-hidden bg-ink-900 pt-20 lg:min-h-screen"
    >
      {/* Background / Right-bleeding Cargo Ship Visual */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="relative h-full w-full will-change-transform lg:ml-[24%] lg:w-[76%]"
          style={prefersReducedMotion ? undefined : { y: parallaxY }}
        >
          <motion.div
            className="relative h-full w-full transform-gpu will-change-transform"
            initial={prefersReducedMotion ? undefined : { scale: 1.08 }}
            animate={prefersReducedMotion ? undefined : { scale: 1 }}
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
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-hero-mobile-fade lg:bg-hero-vignette"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-hero-bottom-fade" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1320px] px-6 py-16 sm:px-10 md:py-24 lg:px-14">
        <div className="max-w-xl">
          <SectionLabel text={hero.label} trigger="mount" delay={0.05} />

          <RevealText
            as="h1"
            lines={hero.headlineLines}
            trigger="mount"
            baseDelay={0.14}
            stagger={0.09}
            withOpacity={false}
            className="mt-6 text-display-hero"
          />

          <Reveal trigger="mount" delay={0.38} duration={MOTION_DURATION.fast} yOffset={16}>
            <p className="mt-6 max-w-[385px] font-sans text-body-fluid text-muted">
              {hero.subtext}
            </p>
          </Reveal>

          <Reveal
            trigger="mount"
            delay={0.48}
            duration={MOTION_DURATION.fast}
            yOffset={14}
            className="mt-9"
          >
            <GoldButton href={hero.ctaHref} onClick={handleCtaClick}>
              {hero.ctaLabel}
            </GoldButton>
          </Reveal>
        </div>
      </div>

      {/* Bottom Hairline */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-8 sm:px-10 lg:px-14">
        <Divider trigger="mount" delay={0.55} />
      </div>
    </section>
  );
}
