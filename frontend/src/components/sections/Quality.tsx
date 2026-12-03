'use client';

import { ChevronDown, FileText } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Divider } from '@/components/ui/Divider';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { WaveDivider } from '@/components/ui/WaveDivider';
import { siteContent } from '@/data/content';
import { useIsMobile } from '@/hooks/useIsMobile';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';

export function Quality() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const disableHeavyMotion = Boolean(prefersReducedMotion) || isMobile;
  const [openStepIndex, setOpenStepIndex] = useState<number | null>(0);
  const { quality } = siteContent;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const photoParallaxY = useTransform(scrollYProgress, [0, 1], ['-12px', '12px']);

  const photoClipVariants: Variants = {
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

  const photoScaleVariants: Variants = {
    hidden: disableHeavyMotion ? {} : { scale: 1.12 },
    visible: {
      ...(disableHeavyMotion ? {} : { scale: 1 }),
      transition: {
        duration: 1.1,
        ease: COVENANT_EASE,
      },
    },
  };

  return (
    <section
      id="quality"
      ref={sectionRef}
      style={{ backgroundColor: '#FFFBEA', color: '#2B2B2B' }}
      className="relative scroll-mt-[58px] overflow-hidden py-14 md:scroll-mt-16 md:py-24 lg:scroll-mt-20 lg:py-32"
    >
      {/* Cream-to-gold background visual */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={quality.bgSrc}
          alt=""
          fill
          quality={80}
          sizes="100vw"
          className="object-cover object-right-bottom"
        />
      </div>

      {/* Bottom full-width wave lines (hidden on mobile for calmer reading) */}
      <WaveDivider
        tone="dark-gold"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden opacity-40 md:block lg:opacity-90"
        svgClassName="h-20 w-full sm:h-28 md:h-36"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Label, Heading, Paragraph & Numbered Compliance Steps */}
          <div className="lg:col-span-6">
            <SectionLabel
              text={quality.label}
              trigger="inView"
              color="#1F4E86"
              lineColor="#B8923A"
            />

            <RevealText
              as="h2"
              lines={quality.headlineLines}
              trigger="inView"
              baseDelay={0.12}
              stagger={0.12}
              color="#1F4E86"
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 3.875rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.015em',
              }}
              className="mt-5 [text-wrap:balance]"
            />

            <Reveal trigger="inView" delay={0.3} yOffset={18}>
              <p
                style={{ color: '#3A3A3A' }}
                className="mt-5 max-w-[500px] font-sans text-[15px] leading-[1.6] md:text-base"
              >
                <span className="md:hidden">{quality.shortText ?? quality.description}</span>
                <span className="hidden md:inline">{quality.description}</span>
              </p>
            </Reveal>

            <ol className="mt-6 md:mt-9">
              {quality.pillars.map((pillar, index) => {
                const rowDelay = isMobile ? 0.1 + index * 0.06 : 0.36 + index * 0.12;
                const itemInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 };
                const itemVisible = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
                const isStepOpen = !isMobile || openStepIndex === index;
                const stepTriggerId = `quality-step-trigger-${pillar.number}`;
                const stepPanelId = `quality-step-panel-${pillar.number}`;

                return (
                  <li key={pillar.number}>
                    <Divider trigger="inView" delay={rowDelay} color="rgba(184, 146, 58, 0.35)" />
                    {isMobile ? (
                      <div className="py-1">
                        <h3>
                          <button
                            id={stepTriggerId}
                            type="button"
                            aria-expanded={isStepOpen}
                            aria-controls={stepPanelId}
                            onClick={() => {
                              setOpenStepIndex((prev) => (prev === index ? null : index));
                            }}
                            className="flex min-h-[52px] w-full items-center gap-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B8923A]"
                          >
                            <span
                              style={{ color: '#1F4E86' }}
                              className="w-8 shrink-0 font-serif text-base font-normal tabular-nums"
                            >
                              {pillar.number}
                            </span>
                            <span
                              style={{ color: '#1A1A1A' }}
                              className="flex-1 font-sans text-[15px] font-medium"
                            >
                              {pillar.title}
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              style={{ color: '#1F4E86' }}
                              className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isStepOpen ? 'rotate-180' : ''}`}
                              strokeWidth={1.75}
                            />
                          </button>
                        </h3>
                        <motion.div
                          id={stepPanelId}
                          role="region"
                          aria-labelledby={stepTriggerId}
                          aria-hidden={!isStepOpen}
                          initial={false}
                          animate={
                            isStepOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0.15 : 0.35,
                            ease: COVENANT_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <p
                            style={{ color: '#4A4A4A' }}
                            className="pb-4 pl-12 pr-2 font-sans text-[15px] leading-[1.6]"
                          >
                            {pillar.description}
                          </p>
                        </motion.div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-[40px_1fr] items-baseline gap-4 py-5 md:grid-cols-[46px_1fr]">
                        <motion.span
                          initial={itemInitial}
                          whileInView={itemVisible}
                          viewport={VIEWPORT_ONCE}
                          transition={{
                            duration: MOTION_DURATION.fast,
                            delay: rowDelay + 0.06,
                            ease: COVENANT_EASE,
                          }}
                          style={{ color: '#1F4E86' }}
                          className="font-serif text-lg font-normal tabular-nums"
                        >
                          {pillar.number}
                        </motion.span>
                        <motion.div
                          initial={itemInitial}
                          whileInView={itemVisible}
                          viewport={VIEWPORT_ONCE}
                          transition={{
                            duration: MOTION_DURATION.fast,
                            delay: rowDelay + 0.14,
                            ease: COVENANT_EASE,
                          }}
                        >
                          <h3
                            style={{ color: '#1A1A1A' }}
                            className="font-sans text-base font-medium"
                          >
                            {pillar.title}
                          </h3>
                          <p
                            style={{ color: '#4A4A4A' }}
                            className="mt-1 font-sans text-[15px] leading-[1.6] lg:text-sm lg:leading-relaxed"
                          >
                            {pillar.description}
                          </p>
                        </motion.div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Column: Inspection Photo + Plain White Evidence Card (no link/button) */}
          <div className="mx-auto w-full max-w-[520px] lg:col-span-5 lg:col-start-8 lg:mx-0 lg:max-w-none">
            <article
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: 'rgba(184, 146, 58, 0.25)',
                boxShadow: isMobile
                  ? '0 8px 24px -10px rgba(31, 41, 55, 0.12)'
                  : '0 22px 50px -18px rgba(31, 41, 55, 0.14), 0 8px 20px -12px rgba(143, 111, 38, 0.18)',
              }}
              className="overflow-hidden rounded-[12px] border lg:rounded-[4px]"
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="relative aspect-video w-full overflow-hidden md:aspect-[1/1.05]"
              >
                <motion.div variants={photoClipVariants} className="relative h-full w-full">
                  <motion.div
                    style={disableHeavyMotion ? undefined : { y: photoParallaxY }}
                    className="relative h-full w-full will-change-transform"
                  >
                    <motion.div variants={photoScaleVariants} className="relative h-full w-full">
                      <Image
                        src={quality.imageSrc}
                        alt={quality.imageAlt}
                        fill
                        quality={isMobile ? 80 : 90}
                        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 520px, 38vw"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>

              <Reveal trigger="inView" delay={0.22} yOffset={16}>
                <div style={{ background: '#FFFFFF' }} className="p-4 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <FileText
                      aria-hidden="true"
                      style={{ color: '#1F4E86' }}
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                    />
                    <h3 style={{ color: '#1A1A1A' }} className="font-sans text-[15px] font-medium">
                      {quality.evidenceCard.title}
                    </h3>
                  </div>
                  <p
                    style={{ color: '#4A4A4A' }}
                    className="mt-2 line-clamp-2 font-sans text-[15px] leading-[1.55] md:mt-2.5 md:line-clamp-none lg:text-sm lg:leading-relaxed"
                  >
                    {quality.evidenceCard.description}
                  </p>
                </div>
              </Reveal>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
