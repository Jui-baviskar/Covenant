'use client';

import { motion, useReducedMotion } from 'motion/react';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface DividerProps {
  trigger?: 'mount' | 'inView';
  delay?: number;
  tone?: 'dark' | 'light';
  color?: string;
  className?: string;
}

export function Divider({
  trigger = 'inView',
  delay = 0,
  tone = 'dark',
  color,
  className,
}: DividerProps) {
  const prefersReducedMotion = useReducedMotion();

  const initialState = prefersReducedMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 };
  const targetState = prefersReducedMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 };

  const bgClass = color ? '' : tone === 'light' ? 'bg-hairline-light' : 'bg-hairline';

  return (
    <motion.div
      aria-hidden="true"
      style={color ? { backgroundColor: color } : undefined}
      className={cn('h-px w-full origin-left', bgClass, className)}
      initial={initialState}
      animate={trigger === 'mount' ? targetState : undefined}
      whileInView={trigger === 'inView' ? targetState : undefined}
      viewport={trigger === 'inView' ? VIEWPORT_ONCE : undefined}
      transition={{
        duration: MOTION_DURATION.base,
        delay,
        ease: COVENANT_EASE,
      }}
    />
  );
}
