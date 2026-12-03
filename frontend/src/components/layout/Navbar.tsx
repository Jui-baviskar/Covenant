'use client';

import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { GoldButton } from '@/components/ui/GoldButton';
import { siteContent } from '@/data/content';
import { NAV_SECTION_IDS, navigationItems, type NavItem } from '@/data/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const { isReady, scrollToSection, scrollToTop, consumePendingFocusId } = useSmoothScroll();
  const observedActiveId = useActiveSection(NAV_SECTION_IDS);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lockedSectionId, setLockedSectionId] = useState<string | null>(null);
  const handledRouteHashRef = useRef<string | null>(null);

  const activeSectionId = isHome ? (lockedSectionId ?? observedActiveId) : null;

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Handle initial load or cross-route navigation to homepage with a URL hash
  useEffect(() => {
    if (!isHome) {
      handledRouteHashRef.current = null;
      return;
    }
    if (!isReady) return;

    const currentHash = window.location.hash;
    if (handledRouteHashRef.current === currentHash) return;
    handledRouteHashRef.current = currentHash;

    const rawHash = currentHash.replace(/^#/, '');
    const targetSectionId = rawHash.split('/')[0] ?? '';
    if (!targetSectionId || !NAV_SECTION_IDS.includes(targetSectionId)) return;
    if (targetSectionId !== 'home' && !document.getElementById(targetSectionId)) return;

    setLockedSectionId(targetSectionId);
    window.requestAnimationFrame(() => {
      scrollToSection(targetSectionId, () => {
        setLockedSectionId(null);
        const focusId = consumePendingFocusId();
        if (focusId) {
          document.getElementById(focusId)?.focus({ preventScroll: true });
        }
      });
    });
  }, [consumePendingFocusId, isHome, isReady, scrollToSection]);

  const navigateToItem = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, item: NavItem): void => {
      event.preventDefault();
      setMobileMenuOpen(false);

      if (!isHome) {
        router.push(`/${item.href}`);
        return;
      }

      const exists = item.sectionId === 'home' || Boolean(document.getElementById(item.sectionId));
      window.history.replaceState(null, '', item.href);

      if (!exists) {
        return;
      }

      setLockedSectionId(item.sectionId);
      scrollToSection(item.sectionId, () => {
        setLockedSectionId(null);
      });
    },
    [isHome, router, scrollToSection]
  );

  const handleLogoClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>): void => {
      event.preventDefault();
      setMobileMenuOpen(false);
      if (!isHome) {
        router.push('/#home');
        return;
      }
      window.history.replaceState(null, '', '#home');
      setLockedSectionId('home');
      scrollToTop(() => {
        setLockedSectionId(null);
      });
    },
    [isHome, router, scrollToTop]
  );

  const handleInquireClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>): void => {
      event.preventDefault();
      setMobileMenuOpen(false);
      if (!isHome) {
        router.push('/#contact');
        return;
      }
      const contactEl = document.getElementById('contact');
      window.history.replaceState(null, '', '#contact');
      if (contactEl) {
        setLockedSectionId('contact');
        scrollToSection('contact', () => {
          setLockedSectionId(null);
        });
      }
    },
    [isHome, router, scrollToSection]
  );

  const { brand, navigation } = siteContent;

  const headerInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 };
  const headerAnimate = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <>
      <motion.header
        initial={headerInitial}
        animate={headerAnimate}
        transition={{ duration: 0.6, ease: COVENANT_EASE }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
          scrolled
            ? 'border-b border-hairline bg-ink-900/95 backdrop-blur-md'
            : 'border-b border-hairline-subtle bg-ink-900/50 bg-nav-gold-glow'
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-6 sm:px-10 lg:px-14"
        >
          <a
            href={isHome ? '#home' : '/#home'}
            onClick={handleLogoClick}
            className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-900"
          >
            <span className="font-serif text-lg font-normal leading-none tracking-[0.22em] text-gold-300 transition-colors group-hover:text-gold-200 sm:text-[21px]">
              {brand.name}
            </span>
            <span className="mt-1.5 font-sans text-[8px] font-medium uppercase leading-none tracking-[0.28em] text-muted">
              {brand.tagline}
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-8">
            {navigationItems.map((item) => {
              const isActive = activeSectionId === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <a
                    href={isHome ? item.href : `/${item.href}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => {
                      navigateToItem(event, item);
                    }}
                    className={cn(
                      'group relative inline-block py-1.5 font-sans text-[13px] tracking-[0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-900',
                      isActive ? 'text-primary' : 'text-primary/75 hover:text-gold-300'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-underline"
                        aria-hidden="true"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.4, ease: COVENANT_EASE }
                        }
                        className="absolute inset-x-0 bottom-0 h-px bg-gold-400"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-gold-400/80 transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <GoldButton
              href={isHome ? navigation.ctaHref : `/${navigation.ctaHref}`}
              onClick={handleInquireClick}
              size="sm"
            >
              {navigation.ctaLabel}
            </GoldButton>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-hairline bg-ink-800/60 text-gold-300 transition-colors hover:border-gold-400 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: COVENANT_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-950/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-2">
              {navigationItems.map((item, index) => {
                const isActive = activeSectionId === item.sectionId;
                return (
                  <motion.li
                    key={item.sectionId}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.05,
                      ease: COVENANT_EASE,
                    }}
                  >
                    <a
                      href={isHome ? item.href : `/${item.href}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => {
                        navigateToItem(event, item);
                      }}
                      className={cn(
                        'flex items-center justify-between border-b border-hairline-subtle py-3.5 font-serif text-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                        isActive ? 'text-gold-400' : 'text-primary/75 hover:text-gold-300'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-px w-8 bg-gold-400" aria-hidden="true" />}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="pt-6">
              <GoldButton
                href={isHome ? navigation.ctaHref : `/${navigation.ctaHref}`}
                onClick={handleInquireClick}
                className="w-full"
              >
                {navigation.ctaLabel}
              </GoldButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
