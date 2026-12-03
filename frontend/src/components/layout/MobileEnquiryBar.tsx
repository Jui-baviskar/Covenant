'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { siteContent } from '@/data/content';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

const SCROLL_SHOW_THRESHOLD_PX = 300;
const KEYBOARD_SHRINK_THRESHOLD_PX = 150;

function isEditableElement(element: Element | null): boolean {
  if (!element) return false;
  const tagName = element.tagName.toUpperCase();
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
    return true;
  }
  return (element as HTMLElement).isContentEditable === true;
}

export function MobileEnquiryBar() {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();
  const isHome = pathname === '/';

  const { isMobileMenuOpen, activeDetailProduct, navigateToEnquiry } = useSmoothScroll();
  const { mobileEnquiry } = siteContent;

  const [scrolledPastThreshold, setScrolledPastThreshold] = useState(false);
  const [isContactInView, setIsContactInView] = useState(false);
  const [isKeyboardOrInputActive, setIsKeyboardOrInputActive] = useState(false);

  // Show after scrolling ~300px past top
  useEffect(() => {
    if (!isHome) {
      setScrolledPastThreshold(false);
      return;
    }

    const updateScroll = (): void => {
      setScrolledPastThreshold(window.scrollY > SCROLL_SHOW_THRESHOLD_PX);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
    };
  }, [isHome]);

  // Hide while #contact is in view
  useEffect(() => {
    if (!isHome) {
      setIsContactInView(false);
      return;
    }

    const target = document.getElementById('contact');
    if (!target) {
      setIsContactInView(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsContactInView(entry.isIntersecting);
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [isHome]);

  // Hide while an input/textarea is focused or the virtual keyboard shrinks visualViewport > 150px
  useEffect(() => {
    let baselineHeight = window.visualViewport?.height ?? window.innerHeight;

    const evaluateState = (): void => {
      const activeFocused = isEditableElement(document.activeElement);
      const vv = window.visualViewport;
      const shrinkPx = vv ? baselineHeight - vv.height : 0;
      const keyboardOpen = shrinkPx > KEYBOARD_SHRINK_THRESHOLD_PX;

      if (!activeFocused && vv && vv.height > baselineHeight) {
        baselineHeight = vv.height;
      }

      setIsKeyboardOrInputActive(activeFocused || keyboardOpen);
    };

    const handleFocusIn = (): void => {
      evaluateState();
    };

    const handleFocusOut = (): void => {
      window.requestAnimationFrame(evaluateState);
    };

    const handleViewportResize = (): void => {
      evaluateState();
    };

    const handleOrientation = (): void => {
      baselineHeight = window.innerHeight;
      evaluateState();
    };

    evaluateState();
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    window.visualViewport?.addEventListener('resize', handleViewportResize);
    window.addEventListener('orientationchange', handleOrientation);

    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
      window.visualViewport?.removeEventListener('resize', handleViewportResize);
      window.removeEventListener('orientationchange', handleOrientation);
    };
  }, []);

  const isVisible =
    isHome &&
    scrolledPastThreshold &&
    !isContactInView &&
    !isMobileMenuOpen &&
    !isKeyboardOrInputActive;

  const productLabel = activeDetailProduct
    ? (activeDetailProduct.shortName ?? activeDetailProduct.name)
    : null;
  const buttonLabel = productLabel
    ? `${mobileEnquiry.productPrefix}${productLabel}`
    : mobileEnquiry.defaultLabel;

  const barVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 0, transitionEnd: { visibility: 'hidden' } }
      : { y: '100%', opacity: 0, transitionEnd: { visibility: 'hidden' } },
    visible: prefersReducedMotion
      ? { opacity: 1, visibility: 'visible' }
      : { y: 0, opacity: 1, visibility: 'visible' },
  };

  return (
    <motion.div
      role="region"
      aria-label={mobileEnquiry.regionAriaLabel}
      aria-hidden={!isVisible}
      inert={!isVisible ? true : undefined}
      variants={barVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      transition={{ duration: 0.35, ease: COVENANT_EASE }}
      style={{ paddingBottom: 'calc(10px + env(safe-area-inset-bottom))' }}
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 border-t border-gold-400/35 bg-ink-900/85 px-4 pt-[10px] backdrop-blur-md md:hidden',
        !isVisible && 'pointer-events-none'
      )}
    >
      <button
        type="button"
        tabIndex={isVisible ? 0 : -1}
        onClick={() => {
          navigateToEnquiry({
            productName: activeDetailProduct ? activeDetailProduct.name : undefined,
          });
        }}
        style={{ color: '#1A1A1A' }}
        className="group inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[4px] bg-gold-cta px-5 font-sans text-[15px] font-medium shadow-gold-btn transition-shadow duration-300 hover:bg-gold-cta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
      >
        <span>{buttonLabel}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          strokeWidth={2}
        />
      </button>
    </motion.div>
  );
}
