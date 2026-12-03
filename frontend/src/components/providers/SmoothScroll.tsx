'use client';

import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { NAVBAR_HEIGHT } from '@/data/navigation';
import { siteContent } from '@/data/content';

export interface ActiveDetailProduct {
  id: string;
  name: string;
  shortName?: string;
}

interface NavigateToEnquiryOptions {
  productName?: string;
  onStart?: () => void;
  onComplete?: () => void;
}

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  isReady: boolean;
  scrollToSection: (sectionId: string, onComplete?: () => void) => boolean;
  scrollToTop: (onComplete?: () => void) => void;
  setPendingFocusId: (elementId: string | null) => void;
  consumePendingFocusId: () => string | null;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  activeDetailProduct: ActiveDetailProduct | null;
  setActiveDetailProduct: (product: ActiveDetailProduct | null) => void;
  prefillMessage: string | null;
  clearPrefillMessage: () => void;
  navigateToEnquiry: (options?: NavigateToEnquiryOptions) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScroll');
  }
  return ctx;
}

interface SmoothScrollProps {
  children: ReactNode;
}

const CLICK_SCROLL_DURATION = 1.2;

export function SmoothScroll({ children }: SmoothScrollProps) {
  const router = useRouter();
  const lenisRef = useRef<Lenis | null>(null);
  const pendingFocusIdRef = useRef<string | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDetailProduct, setActiveDetailProduct] = useState<ActiveDetailProduct | null>(null);
  const [prefillMessage, setPrefillMessage] = useState<string | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsReady(true);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);
    setIsReady(true);

    let animationFrameId = 0;

    const raf = (time: number): void => {
      lenis.raf(time);
      animationFrameId = window.requestAnimationFrame(raf);
    };

    animationFrameId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  const runScrollWithLock = useCallback(
    (target: number | HTMLElement, offset: number, onComplete?: () => void): void => {
      const lenis = lenisRef.current;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!lenis || prefersReducedMotion) {
        const destination =
          typeof target === 'number'
            ? target
            : Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset);
        window.scrollTo({ top: destination, behavior: 'auto' });
        if (onComplete) {
          window.requestAnimationFrame(onComplete);
        }
        return;
      }

      let finished = false;
      let fallbackTimer = 0;

      const finish = (): void => {
        if (finished) return;
        finished = true;
        window.clearTimeout(fallbackTimer);
        window.removeEventListener('wheel', finish);
        window.removeEventListener('touchstart', finish);
        onComplete?.();
      };

      window.addEventListener('wheel', finish, { passive: true, once: true });
      window.addEventListener('touchstart', finish, { passive: true, once: true });
      fallbackTimer = window.setTimeout(finish, CLICK_SCROLL_DURATION * 1000 + 200);

      lenis.scrollTo(target, {
        offset,
        duration: CLICK_SCROLL_DURATION,
        onComplete: finish,
      });
    },
    []
  );

  const scrollToTop = useCallback(
    (onComplete?: () => void): void => {
      runScrollWithLock(0, 0, onComplete);
    },
    [runScrollWithLock]
  );

  const scrollToSection = useCallback(
    (sectionId: string, onComplete?: () => void): boolean => {
      if (sectionId === 'home') {
        runScrollWithLock(0, 0, onComplete);
        return true;
      }

      const element = document.getElementById(sectionId);
      if (!element) {
        onComplete?.();
        return false;
      }

      // Lenis reads CSS `scroll-margin-top` (scroll-mt-16 / scroll-mt-20) automatically;
      // pass offset 0 for Lenis to avoid subtracting it twice, while keeping
      // the negative navbar height for the native reduced-motion fallback.
      const lenis = lenisRef.current;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const activeNavbarHeight = window.innerWidth >= 1024 ? NAVBAR_HEIGHT : 64;
      const offset = !lenis || prefersReducedMotion ? -activeNavbarHeight : 0;

      runScrollWithLock(element, offset, onComplete);
      return true;
    },
    [runScrollWithLock]
  );

  const setPendingFocusId = useCallback((elementId: string | null): void => {
    pendingFocusIdRef.current = elementId;
  }, []);

  const consumePendingFocusId = useCallback((): string | null => {
    const id = pendingFocusIdRef.current;
    pendingFocusIdRef.current = null;
    return id;
  }, []);

  const clearPrefillMessage = useCallback((): void => {
    setPrefillMessage(null);
  }, []);

  const navigateToEnquiry = useCallback(
    (options?: NavigateToEnquiryOptions): void => {
      options?.onStart?.();
      setIsMobileMenuOpen(false);

      if (options?.productName) {
        setPrefillMessage(
          siteContent.mobileEnquiry.messageTemplate.replace('{product}', options.productName)
        );
      } else {
        setPrefillMessage(null);
      }

      if (window.location.pathname !== '/') {
        setPendingFocusId('contact-name');
        router.push('/#contact');
        return;
      }

      window.history.replaceState(null, '', '#contact');
      const didScroll = scrollToSection('contact', () => {
        document.getElementById('contact-name')?.focus({ preventScroll: true });
        options?.onComplete?.();
      });

      if (!didScroll) {
        options?.onComplete?.();
      }
    },
    [router, scrollToSection, setPendingFocusId]
  );

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis: lenisInstance,
      isReady,
      scrollToSection,
      scrollToTop,
      setPendingFocusId,
      consumePendingFocusId,
      isMobileMenuOpen,
      setIsMobileMenuOpen,
      activeDetailProduct,
      setActiveDetailProduct,
      prefillMessage,
      clearPrefillMessage,
      navigateToEnquiry,
    }),
    [
      activeDetailProduct,
      clearPrefillMessage,
      consumePendingFocusId,
      isMobileMenuOpen,
      isReady,
      lenisInstance,
      navigateToEnquiry,
      prefillMessage,
      scrollToSection,
      scrollToTop,
      setPendingFocusId,
    ]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SmoothScrollContext.Provider>
  );
}
