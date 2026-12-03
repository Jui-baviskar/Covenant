'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  trigger?: 'mount' | 'inView';
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export function Reveal({
  children,
  trigger = 'inView',
  delay = 0,
  duration = MOTION_DURATION.base,
  yOffset = 24,
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  const initialState = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: yOffset };
  const visibleState = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={initialState}
      animate={trigger === 'mount' ? visibleState : undefined}
      whileInView={trigger === 'inView' ? visibleState : undefined}
      viewport={trigger === 'inView' ? VIEWPORT_ONCE : undefined}
      transition={{
        duration,
        delay,
        ease: COVENANT_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
