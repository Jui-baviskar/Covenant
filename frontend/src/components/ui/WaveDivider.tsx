'use client';

import { motion, useReducedMotion } from 'motion/react';
import { COVENANT_EASE, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface WaveDividerProps {
  className?: string;
  svgClassName?: string;
  animateDraw?: boolean;
  tone?: 'gold' | 'dark-gold';
  viewportAmount?: number;
}

export function WaveDivider({
  className,
  svgClassName,
  animateDraw = true,
  tone = 'gold',
  viewportAmount = VIEWPORT_ONCE.amount,
}: WaveDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  const strokeClasses =
    tone === 'dark-gold'
      ? ['text-gold-600/55', 'text-gold-500/40', 'text-gold-600/35']
      : ['text-gold-400/75', 'text-gold-300/45', 'text-gold-500/45'];

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none relative w-full overflow-hidden select-none', className)}
    >
      <motion.svg
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        className={cn('h-24 w-full sm:h-32 md:h-40 lg:h-48', svgClassName)}
        animate={
          prefersReducedMotion || !animateDraw
            ? undefined
            : {
                y: [0, -5, 0],
              }
        }
        transition={
          prefersReducedMotion || !animateDraw
            ? undefined
            : {
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      >
        <motion.path
          d="M -20 198 C 220 96, 460 112, 740 156 C 1030 202, 1260 142, 1460 44"
          stroke="currentColor"
          className={strokeClasses[0]}
          strokeWidth={2.2}
          strokeLinecap="round"
          initial={animateDraw ? { pathLength: 0, opacity: 0 } : undefined}
          whileInView={animateDraw ? { pathLength: 1, opacity: 1 } : undefined}
          viewport={animateDraw ? { once: true, amount: viewportAmount } : undefined}
          transition={{
            pathLength: { duration: 1.6, ease: COVENANT_EASE },
            opacity: { duration: 0.6, ease: COVENANT_EASE },
          }}
        />
        <motion.path
          d="M -20 174 C 240 82, 510 124, 790 162 C 1070 200, 1270 122, 1460 58"
          stroke="currentColor"
          className={strokeClasses[1]}
          strokeWidth={0.95}
          strokeLinecap="round"
          initial={animateDraw ? { pathLength: 0, opacity: 0 } : undefined}
          whileInView={animateDraw ? { pathLength: 1, opacity: 1 } : undefined}
          viewport={animateDraw ? { once: true, amount: viewportAmount } : undefined}
          transition={{
            pathLength: { duration: 1.85, delay: 0.15, ease: COVENANT_EASE },
            opacity: { duration: 0.7, delay: 0.15, ease: COVENANT_EASE },
          }}
        />
        <motion.path
          d="M -20 214 C 260 132, 480 120, 720 146 C 980 174, 1230 156, 1460 74"
          stroke="currentColor"
          className={strokeClasses[2]}
          strokeWidth={0.8}
          strokeLinecap="round"
          initial={animateDraw ? { pathLength: 0, opacity: 0 } : undefined}
          whileInView={animateDraw ? { pathLength: 1, opacity: 1 } : undefined}
          viewport={animateDraw ? { once: true, amount: viewportAmount } : undefined}
          transition={{
            pathLength: { duration: 2.0, delay: 0.25, ease: COVENANT_EASE },
            opacity: { duration: 0.8, delay: 0.25, ease: COVENANT_EASE },
          }}
        />
      </motion.svg>
    </div>
  );
}
