'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import Image from 'next/image';
import { NumberedList } from '@/components/ui/NumberedList';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { WaveDivider } from '@/components/ui/WaveDivider';
import { siteContent } from '@/data/content';
import { useIsMobile } from '@/hooks/useIsMobile';
import { COVENANT_EASE, MOTION_DURATION } from '@/lib/motion';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const disableZoom = Boolean(prefersReducedMotion) || isMobile;
  const { about } = siteContent;

  const frameVariants: Variants = {
    hidden:
      prefersReducedMotion || isMobile
        ? { opacity: 0, y: isMobile && !prefersReducedMotion ? 12 : 0 }
        : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.9 },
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

  const imageZoomVariants: Variants = {
    hidden: disableZoom ? {} : { scale: 1.2 },
    visible: {
      ...(disableZoom ? {} : { scale: 1 }),
      transition: {
        duration: 1.25,
        ease: COVENANT_EASE,
      },
    },
  };

  return (
    <section
      id="about"
      className="relative scroll-mt-[58px] overflow-hidden bg-about-surface py-14 md:scroll-mt-16 md:pb-0 md:pt-24 lg:scroll-mt-20 lg:pt-20 xl:pt-24"
    >
      {/* Warm gold bottom-right radial ambient glow (calmer on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-about-gold-glow opacity-45 md:opacity-100"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Warehouse Visual: below accordion on mobile (<1024px), left column on desktop */}
          <motion.div
            className="order-2 lg:order-1 lg:col-span-5 xl:col-span-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div
              variants={frameVariants}
              className="relative aspect-[16/10] max-h-[60vh] w-full overflow-hidden rounded-[12px] border border-hairline bg-ink-800 shadow-sm lg:aspect-square lg:max-h-none lg:rounded-[4px] lg:shadow-warehouse-frame"
            >
              <motion.div variants={imageZoomVariants} className="relative h-full w-full">
                <Image
                  src={about.imageSrc}
                  alt={about.imageAlt}
                  fill
                  quality={isMobile ? 80 : 95}
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Copy & Numbered Pillars */}
          <div className="order-1 lg:order-2 lg:col-span-7 xl:col-span-7 lg:pl-4">
            <SectionLabel text={about.label} trigger="inView" />

            <RevealText
              as="h2"
              lines={about.headlineLines}
              trigger="inView"
              baseDelay={0.12}
              stagger={0.12}
              className="mt-5 text-[clamp(1.75rem,6vw,2rem)] leading-[1.12] [text-wrap:balance] lg:text-display-section"
            />

            <Reveal trigger="inView" delay={0.32} yOffset={22}>
              <p className="mt-5 max-w-[540px] font-sans text-[15px] leading-[1.6] text-muted md:text-base lg:text-body-fluid">
                <span className="md:hidden">{about.shortText ?? about.description}</span>
                <span className="hidden md:inline">{about.description}</span>
              </p>
            </Reveal>

            <NumberedList items={about.pillars} collapsibleOnMobile className="mt-6 md:mt-9" />
          </div>
        </div>
      </div>

      {/* Bottom Flowing Gold Wave Divider (hidden on mobile for a calmer scroll) */}
      <WaveDivider className="relative z-10 mt-10 hidden opacity-45 md:mt-14 md:block lg:opacity-100" />
    </section>
  );
}
