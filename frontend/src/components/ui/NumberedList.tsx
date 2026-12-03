'use client';

import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Divider } from '@/components/ui/Divider';
import { useIsMobile } from '@/hooks/useIsMobile';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { NumberedItem } from '@/types';

interface NumberedListProps {
  items: NumberedItem[];
  collapsibleOnMobile?: boolean;
  className?: string;
}

export function NumberedList({ items, collapsibleOnMobile = false, className }: NumberedListProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const useAccordion = collapsibleOnMobile && isMobile;

  return (
    <ol className={cn('space-y-0', className)}>
      {items.map((item, index) => {
        const rowDelay = isMobile ? index * 0.06 : index * 0.14;
        const isOpen = !useAccordion || openIndex === index;
        const panelId = `about-pillar-panel-${item.number}`;
        const triggerId = `about-pillar-trigger-${item.number}`;

        const numberInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
        const numberTarget = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
        const textInitial = prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: isMobile ? 12 : 18 };
        const textTarget = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

        return (
          <li key={item.number} className="group">
            <Divider delay={rowDelay} />
            {useAccordion ? (
              <div className="py-1">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      setOpenIndex((prev) => (prev === index ? null : index));
                    }}
                    className="flex min-h-[52px] w-full items-center gap-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                  >
                    <span className="w-8 shrink-0 font-serif text-base font-normal tracking-wide text-gold-400">
                      {item.number}
                    </span>
                    <span className="flex-1 font-sans text-[15px] font-semibold tracking-tight text-primary">
                      {item.title}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-4 shrink-0 text-gold-400 transition-transform duration-300',
                        isOpen && 'rotate-180'
                      )}
                      strokeWidth={1.75}
                    />
                  </button>
                </h3>
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.35,
                    ease: COVENANT_EASE,
                  }}
                  className="overflow-hidden"
                >
                  <p className="pb-4 pl-12 pr-2 font-sans text-[15px] leading-[1.6] text-muted">
                    {item.description}
                  </p>
                </motion.div>
              </div>
            ) : (
              <div className="grid grid-cols-[44px_1fr] items-baseline gap-4 py-5 md:grid-cols-[52px_1fr] md:py-6">
                <motion.span
                  className="font-serif text-lg font-normal tracking-wide text-gold-400 md:text-xl"
                  initial={numberInitial}
                  whileInView={numberTarget}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: MOTION_DURATION.fast,
                    delay: rowDelay + 0.08,
                    ease: COVENANT_EASE,
                  }}
                >
                  {item.number}
                </motion.span>
                <motion.div
                  initial={textInitial}
                  whileInView={textTarget}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: MOTION_DURATION.base,
                    delay: rowDelay + 0.16,
                    ease: COVENANT_EASE,
                  }}
                >
                  <h3 className="font-sans text-[15px] font-semibold tracking-tight text-primary md:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[15px] leading-[1.6] text-muted lg:text-sm lg:leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
