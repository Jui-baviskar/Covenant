'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface GoldButtonBaseProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  size?: 'sm' | 'md';
  rounded?: 'sm' | 'pill';
  showArrow?: boolean;
  leftIcon?: ReactNode;
  ariaLabel?: string;
  style?: CSSProperties;
}

interface GoldButtonAsLink extends GoldButtonBaseProps {
  href: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
  disabled?: never;
}

interface GoldButtonAsButton extends GoldButtonBaseProps {
  href?: undefined;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export type GoldButtonProps = GoldButtonAsLink | GoldButtonAsButton;

export function GoldButton({
  children,
  className,
  wrapperClassName,
  size = 'md',
  rounded = 'sm',
  showArrow = true,
  leftIcon,
  ariaLabel,
  style,
  href,
  onClick,
  type = 'button',
  disabled = false,
}: GoldButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const sizeClasses =
    size === 'sm'
      ? 'h-10 px-5 text-[11px] font-semibold tracking-[0.16em] uppercase'
      : 'h-12 px-7 text-[13px] font-medium tracking-[0.04em]';

  const radiusClass = rounded === 'pill' ? 'rounded-full' : 'rounded-[2px]';

  const baseClasses = cn(
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden bg-gold-cta text-ink-900 shadow-gold-btn transition-shadow duration-300 hover:bg-gold-cta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900',
    radiusClass,
    sizeClasses,
    disabled && 'pointer-events-none opacity-50',
    className
  );

  const innerContent = (
    <>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
        />
      )}
      {leftIcon && <span className="relative z-10 inline-flex shrink-0">{leftIcon}</span>}
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className={cn(
            'relative z-10 h-3.5 w-3.5 shrink-0 transition-transform duration-300',
            !prefersReducedMotion && 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
          )}
          strokeWidth={2}
        />
      )}
    </>
  );

  if (href !== undefined) {
    return (
      <motion.div
        className={cn('inline-block', wrapperClassName)}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.2, ease: COVENANT_EASE }}
      >
        <Link
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          style={style}
          className={baseClasses}
        >
          {innerContent}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2, ease: COVENANT_EASE }}
      style={style}
      className={baseClasses}
    >
      {innerContent}
    </motion.button>
  );
}
