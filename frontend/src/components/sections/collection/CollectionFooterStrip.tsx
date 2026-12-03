'use client';

import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Divider } from '@/components/ui/Divider';
import { Reveal } from '@/components/ui/Reveal';
import { collectionContent } from '@/data/products';
import { useIsMobile } from '@/hooks/useIsMobile';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function CollectionFooterStrip() {
  const { footerStrip } = collectionContent;
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(false);

  const showExtra = !isMobile || expanded;

  return (
    <div className="mt-10 md:mt-16">
      <Divider trigger="inView" />

      <div className="grid grid-cols-1 gap-4 pt-8 md:grid-cols-12 md:items-start md:gap-10 md:pt-12">
        <Reveal trigger="inView" delay={0.1} yOffset={16} className="md:col-span-5">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold-400 md:text-label-xs">
            {footerStrip.label}
          </p>

          <h3 className="mt-3 font-serif text-[28px] font-normal leading-tight text-primary [text-wrap:balance] md:text-display-strip">
            <span className="block">{footerStrip.headingLines[0]}</span>
            <span className="block">{footerStrip.headingLines[1]}</span>
          </h3>

          <p className="mt-3 hidden font-sans text-sm leading-relaxed text-muted md:block lg:text-xs">
            {footerStrip.helperText}
          </p>
        </Reveal>

        <Reveal
          trigger="inView"
          delay={0.18}
          yOffset={16}
          className="md:col-span-7 md:space-y-3.5 md:pl-8 lg:pl-14"
        >
          <p className="max-w-xl font-sans text-[15px] leading-[1.6] text-muted lg:text-sm lg:leading-relaxed">
            {footerStrip.leadParagraph}
          </p>

          <motion.div
            id="collection-strip-extra"
            aria-hidden={!showExtra}
            initial={false}
            animate={showExtra ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.35,
              ease: COVENANT_EASE,
            }}
            className="overflow-hidden"
          >
            <div className="space-y-2.5 pt-3 md:space-y-3.5 md:pt-0">
              <p className="font-sans text-[15px] font-medium leading-[1.6] text-gold-400 md:text-sm lg:text-[13px]">
                {footerStrip.highlightLine}
              </p>

              <p className="font-sans text-[15px] leading-[1.6] text-muted md:text-sm lg:text-[13px]">
                {footerStrip.supportingLine}
              </p>
            </div>
          </motion.div>

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="collection-strip-extra"
            onClick={() => {
              setExpanded((prev) => !prev);
            }}
            className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 font-sans text-sm font-medium text-gold-300 underline decoration-gold-400/45 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 md:hidden"
          >
            <span>{expanded ? footerStrip.readLessLabel : footerStrip.readMoreLabel}</span>
            <ChevronDown
              aria-hidden="true"
              className={cn('h-4 w-4 transition-transform duration-300', expanded && 'rotate-180')}
              strokeWidth={1.75}
            />
          </button>
        </Reveal>
      </div>
    </div>
  );
}
