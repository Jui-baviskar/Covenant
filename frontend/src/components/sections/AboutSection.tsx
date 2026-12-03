'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import Image from 'next/image';
import { NumberedList } from '@/components/ui/NumberedList';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { WaveDivider } from '@/components/ui/WaveDivider';
import { siteContent } from '@/data/content';
import { COVENANT_EASE, MOTION_DURATION } from '@/lib/motion';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const { about } = siteContent;

  const frameVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.9 },
    visible: {
      ...(prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }),
      transition: {
        duration: MOTION_DURATION.slow,
        ease: COVENANT_EASE,
      },
    },
  };

  const imageZoomVariants: Variants = {
    hidden: prefersReducedMotion ? {} : { scale: 1.2 },
    visible: {
      ...(prefersReducedMotion ? {} : { scale: 1 }),
      transition: {
        duration: 1.25,
        ease: COVENANT_EASE,
      },
    },
  };

  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-about-surface pt-14 sm:pt-16 md:pt-20 lg:pt-20 xl:pt-24"
    >
      {/* Warm gold bottom-right radial ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-about-gold-glow" />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Left Column: Warehouse Visual */}
          <motion.div
            className="lg:col-span-5 xl:col-span-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div
              variants={frameVariants}
              className="relative aspect-square w-full overflow-hidden rounded-[4px] border border-hairline bg-ink-800 shadow-warehouse-frame"
            >
              <motion.div variants={imageZoomVariants} className="relative h-full w-full">
                <Image
                  src={about.imageSrc}
                  alt={about.imageAlt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Copy & Numbered Pillars */}
          <div className="lg:col-span-7 xl:col-span-7 lg:pl-4">
            <SectionLabel text={about.label} trigger="inView" />

            <RevealText
              as="h2"
              lines={about.headlineLines}
              trigger="inView"
              baseDelay={0.12}
              stagger={0.12}
              className="mt-5 text-display-section"
            />

            <Reveal trigger="inView" delay={0.32} yOffset={22}>
              <p className="mt-5 max-w-[540px] font-sans text-body-fluid text-muted">
                {about.description}
              </p>
            </Reveal>

            <NumberedList items={about.pillars} className="mt-9" />
          </div>
        </div>
      </div>

      {/* Bottom Flowing Gold Wave Divider */}
      <WaveDivider className="relative z-10 mt-10 md:mt-14" />
    </section>
  );
}
