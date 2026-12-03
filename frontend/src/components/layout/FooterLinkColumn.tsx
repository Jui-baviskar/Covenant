'use client';

import { motion, useReducedMotion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { COVENANT_EASE } from '@/lib/motion';
import type { FooterLinkItem } from '@/types';

interface FooterLinkColumnProps {
  ariaLabel: string;
  items: FooterLinkItem[];
  baseDelay?: number;
  className?: string;
}

const FOOTER_VIEWPORT = { once: true, amount: 0.2 } as const;

export function FooterLinkColumn({
  ariaLabel,
  items,
  baseDelay = 0.14,
  className,
}: FooterLinkColumnProps) {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();
  const { scrollToSection, setPendingFocusId } = useSmoothScroll();
  const isHome = pathname === '/';

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, item: FooterLinkItem): void => {
    if (!item.href.startsWith('#') || !item.sectionId) {
      return;
    }

    event.preventDefault();

    if (!isHome) {
      if (item.focusTargetId) {
        setPendingFocusId(item.focusTargetId);
      }
      router.push(`/${item.href}`);
      return;
    }

    window.history.replaceState(null, '', item.href);
    scrollToSection(item.sectionId, () => {
      if (item.focusTargetId) {
        document.getElementById(item.focusTargetId)?.focus({ preventScroll: true });
      }
    });
  };

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className="space-y-1 md:space-y-[22px]">
        {items.map((item, index) => {
          const resolvedHref = item.href.startsWith('#') && !isHome ? `/${item.href}` : item.href;

          return (
            <motion.li
              key={item.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={FOOTER_VIEWPORT}
              transition={{
                duration: 0.75,
                delay: baseDelay + index * 0.08,
                ease: COVENANT_EASE,
              }}
            >
              <a
                href={resolvedHref}
                onClick={(event) => {
                  handleLinkClick(event, item);
                }}
                className="group relative inline-flex min-h-[44px] items-center font-sans text-[14px] text-white/85 transition-colors duration-300 hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-900 md:min-h-0"
              >
                <span className="relative py-0.5">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold-400 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </span>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}
