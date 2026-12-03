'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Divider } from '@/components/ui/Divider';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { NumberedItem } from '@/types';

interface NumberedListProps {
  items: NumberedItem[];
  className?: string;
}

export function NumberedList({ items, className }: NumberedListProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ol className={cn('space-y-0', className)}>
      {items.map((item, index) => {
        const rowDelay = index * 0.14;
        const numberInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
        const numberTarget = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
        const textInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 };
        const textTarget = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

        return (
          <li key={item.number} className="group">
            <Divider delay={rowDelay} />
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
          </li>
        );
      })}
    </ol>
  );
}
