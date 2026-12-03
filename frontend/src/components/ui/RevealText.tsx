'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import type { CSSProperties } from 'react';
import { COVENANT_EASE, MOTION_DURATION } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface RevealTextProps {
  lines: readonly string[];
  as?: 'h1' | 'h2' | 'h3';
  trigger?: 'mount' | 'inView';
  baseDelay?: number;
  stagger?: number;
  withOpacity?: boolean;
  tone?: 'dark' | 'light';
  color?: string;
  colorClassName?: string;
  style?: CSSProperties;
  className?: string;
  lineClassName?: string;
}

const HEADING_COMPONENTS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} as const;

export function RevealText({
  lines,
  as = 'h2',
  trigger = 'inView',
  baseDelay = 0.1,
  stagger = 0.12,
  withOpacity = true,
  tone = 'dark',
  color,
  colorClassName,
  style,
  className,
  lineClassName,
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const MotionHeading = HEADING_COMPONENTS[as];

  const resolvedColorClass = color
    ? ''
    : (colorClassName ?? (tone === 'light' ? 'text-navy-700' : 'text-primary'));

  const headingStyle: CSSProperties | undefined =
    color || style ? { ...style, ...(color ? { color } : {}) } : undefined;
  const lineStyle: CSSProperties | undefined = color ? { color } : undefined;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: baseDelay,
        staggerChildren: stagger,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : withOpacity
        ? { y: '108%', opacity: 0 }
        : { y: '105%' },
    visible: {
      ...(prefersReducedMotion
        ? { opacity: 1 }
        : withOpacity
          ? { y: '0%', opacity: 1 }
          : { y: '0%' }),
      transition: {
        duration: MOTION_DURATION.base,
        ease: COVENANT_EASE,
      },
    },
  };

  return (
    <MotionHeading
      style={headingStyle}
      className={cn('font-serif font-normal', resolvedColorClass, className)}
      variants={containerVariants}
      initial="hidden"
      animate={trigger === 'mount' ? 'visible' : undefined}
      whileInView={trigger === 'inView' ? 'visible' : undefined}
      viewport={trigger === 'inView' ? { once: true, amount: 0.15 } : undefined}
    >
      {lines.map((line) => (
        <span key={line} style={lineStyle} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            style={lineStyle}
            className={cn('block', lineClassName)}
            variants={lineVariants}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionHeading>
  );
}
