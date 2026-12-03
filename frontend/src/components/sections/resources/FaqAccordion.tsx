'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Divider } from '@/components/ui/Divider';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';
import type { FaqItem } from '@/types';

interface FaqAccordionProps {
  items: FaqItem[];
}

const HAIRLINE_COLOR = 'rgba(232, 200, 117, 0.35)';

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = items.length;
    if (total === 0) return;

    let targetIndex: number | null = null;
    if (event.key === 'ArrowDown') {
      targetIndex = (index + 1) % total;
    } else if (event.key === 'ArrowUp') {
      targetIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = total - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      buttonRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <div className="w-full">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        const isLast = index === items.length - 1;

        return (
          <motion.div
            key={item.id}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: shouldReduceMotion ? 0.35 : MOTION_DURATION.fast,
              delay: index * 0.08,
              ease: COVENANT_EASE,
            }}
          >
            <Divider trigger="inView" delay={0.05 + index * 0.06} color={HAIRLINE_COLOR} />

            <h3>
              <button
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="group flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400/70 lg:py-6"
              >
                <span className="font-sans text-base font-normal leading-snug text-primary transition-colors duration-300 group-hover:text-gold-300 sm:text-[18px]">
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className="-mr-3 relative flex h-11 w-11 shrink-0 items-center justify-center text-muted transition-colors duration-300 group-hover:text-gold-400 lg:mr-0 lg:h-4 lg:w-4"
                >
                  <span className="block h-[1.5px] w-3.5 bg-current" />
                  <motion.span
                    animate={
                      isOpen
                        ? { rotate: 90, scaleY: 0, opacity: 0 }
                        : { rotate: 0, scaleY: 1, opacity: 1 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.28,
                      ease: COVENANT_EASE,
                    }}
                    className="absolute block h-3.5 w-[1.5px] bg-current"
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : {
                          height: { duration: 0.45, ease: COVENANT_EASE },
                          opacity: { duration: 0.35, ease: COVENANT_EASE },
                        }
                  }
                  className="overflow-hidden"
                >
                  <p className="pb-7 pr-6 font-sans text-[15px] leading-[1.65] text-muted sm:pr-10 sm:text-[15px] lg:leading-[1.7]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {isLast && (
              <Divider trigger="inView" delay={0.08 + items.length * 0.06} color={HAIRLINE_COLOR} />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
