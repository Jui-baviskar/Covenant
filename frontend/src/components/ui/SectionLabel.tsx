'use client';

import { motion, useReducedMotion } from 'motion/react';
import { COVENANT_EASE, MOTION_DURATION, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/lib/utils';

export type SectionTone = 'dark' | 'light';

interface SectionLabelProps {
  text: string;
  trigger?: 'mount' | 'inView';
  delay?: number;
  tone?: SectionTone;
  color?: string;
  lineColor?: string;
  className?: string;
  lineClassName?: string;
  textClassName?: string;
}

export function SectionLabel({
  text,
  trigger = 'inView',
  delay = 0,
  tone = 'dark',
  color,
  lineColor,
  className,
  lineClassName,
  textClassName,
}: SectionLabelProps) {
  const prefersReducedMotion = useReducedMotion();

  const resolvedLineClass = lineColor
    ? ''
    : (lineClassName ?? (tone === 'light' ? 'bg-gold-500' : 'bg-gold-400'));
  const resolvedTextClass = color
    ? ''
    : (textClassName ?? (tone === 'light' ? 'text-navy-700' : 'text-gold-400'));

  const lineInitial = prefersReducedMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 };
  const lineTarget = prefersReducedMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 };
  const textInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 };
  const textTarget = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 };

  return (
    <div className={cn('inline-flex items-center gap-3.5', className)}>
      <motion.span
        aria-hidden="true"
        style={lineColor ? { backgroundColor: lineColor } : undefined}
        className={cn('block h-px w-6 origin-left', resolvedLineClass)}
        initial={lineInitial}
        animate={trigger === 'mount' ? lineTarget : undefined}
        whileInView={trigger === 'inView' ? lineTarget : undefined}
        viewport={trigger === 'inView' ? VIEWPORT_ONCE : undefined}
        transition={{
          duration: MOTION_DURATION.fast,
          delay,
          ease: COVENANT_EASE,
        }}
      />
      <motion.span
        style={color ? { color } : undefined}
        className={cn('font-sans text-label-xs font-medium uppercase', resolvedTextClass)}
        initial={textInitial}
        animate={trigger === 'mount' ? textTarget : undefined}
        whileInView={trigger === 'inView' ? textTarget : undefined}
        viewport={trigger === 'inView' ? VIEWPORT_ONCE : undefined}
        transition={{
          duration: MOTION_DURATION.fast,
          delay: delay + 0.18,
          ease: COVENANT_EASE,
        }}
      >
        {text}
      </motion.span>
    </div>
  );
}
