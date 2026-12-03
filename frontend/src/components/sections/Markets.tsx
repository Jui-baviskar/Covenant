'use client';

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { WaveDivider } from '@/components/ui/WaveDivider';
import { siteContent } from '@/data/content';
import { useIsMobile } from '@/hooks/useIsMobile';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';

export function Markets() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const disableHeavyMotion = Boolean(prefersReducedMotion) || isMobile;
  const { markets } = siteContent;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-18px', '18px']);

  const imageClipVariants: Variants = {
    hidden:
      prefersReducedMotion || isMobile
        ? { opacity: 0, y: isMobile && !prefersReducedMotion ? 12 : 0 }
        : { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0.9 },
    visible: {
      ...(prefersReducedMotion || isMobile
        ? { opacity: 1, y: 0 }
        : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }),
      transition: {
        duration: isMobile ? 0.5 : MOTION_DURATION.slow,
        ease: COVENANT_EASE,
      },
    },
  };

  const imageScaleVariants: Variants = {
    hidden: disableHeavyMotion ? {} : { scale: 1.15 },
    visible: {
      ...(disableHeavyMotion ? {} : { scale: 1 }),
      transition: {
        duration: 1.15,
        ease: COVENANT_EASE,
      },
    },
  };

  return (
    <section
      id="markets"
      ref={sectionRef}
      className="relative scroll-mt-[58px] overflow-hidden bg-ink-900 py-14 md:scroll-mt-16 md:py-24 lg:scroll-mt-20 lg:py-32"
    >
      {/* Background image + readability & seamless top blend overlays */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={markets.bgSrc}
          alt=""
          fill
          quality={80}
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-markets-scrim" />
        <div className="absolute inset-0 bg-markets-top-blend" />
      </div>

      {/* Right-edge vertical gold wave lines drawing on scroll (desktop only) */}
      <WaveDivider
        className="pointer-events-none absolute -right-[220px] top-1/2 z-20 hidden w-[700px] -translate-y-1/2 rotate-90 opacity-55 lg:block"
        svgClassName="h-28 w-full lg:h-32"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* Left Column: Label, Heading, Paragraph & Compact Numbered List */}
          <div className="md:col-span-6 lg:col-span-5">
            <SectionLabel text={markets.label} trigger="inView" />

            <RevealText
              as="h2"
              lines={markets.headlineLines}
              trigger="inView"
              baseDelay={0.12}
              stagger={0.12}
              className="mt-5 text-[clamp(1.75rem,6vw,2rem)] leading-[1.12] [text-wrap:balance] lg:text-display-markets"
            />

            <Reveal trigger="inView" delay={0.28} yOffset={20}>
              <p className="mt-5 max-w-[520px] font-sans text-[15px] leading-[1.6] text-primary/85 md:text-base">
                <span className="md:hidden">{markets.shortText ?? markets.description}</span>
                <span className="hidden md:inline">{markets.description}</span>
              </p>
            </Reveal>

            {/* Mobile: compact rounded chips */}
            <ul className="mt-6 flex flex-wrap gap-2 md:hidden">
              {markets.items.map((item) => (
                <li
                  key={item.number}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-gold-400/35 bg-ink-900/60 px-3 py-1.5 font-sans text-sm text-primary"
                >
                  <span className="text-xs font-medium tabular-nums text-gold-400">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <ol className="mt-8 hidden space-y-3.5 md:block">
              {markets.items.map((item, index) => {
                const rowDelay = 0.42 + index * 0.1;
                const itemInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
                const itemVisible = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

                return (
                  <li key={item.number} className="flex items-baseline gap-4">
                    <motion.span
                      initial={itemInitial}
                      whileInView={itemVisible}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: MOTION_DURATION.fast,
                        delay: rowDelay,
                        ease: COVENANT_EASE,
                      }}
                      className="w-6 shrink-0 font-sans text-xs font-medium tabular-nums text-muted/75"
                    >
                      {item.number}
                    </motion.span>
                    <motion.span
                      initial={itemInitial}
                      whileInView={itemVisible}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: MOTION_DURATION.fast,
                        delay: rowDelay + 0.06,
                        ease: COVENANT_EASE,
                      }}
                      className="font-sans text-[15px] font-normal text-primary"
                    >
                      {item.label}
                    </motion.span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Column: Ship Visual with Clip-Path Reveal & Gentle Scroll Parallax */}
          <div className="md:col-span-6 lg:col-span-7">
            <motion.div
              style={disableHeavyMotion ? undefined : { y: parallaxY }}
              className="will-change-transform"
            >
              <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE}>
                <motion.div
                  variants={imageClipVariants}
                  className="relative aspect-video max-h-[60vh] w-full overflow-hidden rounded-[12px] border border-gold-border-subtle bg-ink-800 shadow-sm md:aspect-[16/10] md:max-h-none lg:aspect-[1.3/1] lg:rounded-[4px] lg:shadow-warehouse-frame"
                >
                  <motion.div variants={imageScaleVariants} className="relative h-full w-full">
                    <Image
                      src={markets.imageSrc}
                      alt={markets.imageAlt}
                      fill
                      quality={isMobile ? 80 : 90}
                      sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 45vw, 52vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
