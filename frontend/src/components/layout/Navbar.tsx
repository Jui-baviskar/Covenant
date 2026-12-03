'use client';

import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { formatWhatsAppConfig } from '@/components/sections/contact/ContactInfo';
import { GoldButton } from '@/components/ui/GoldButton';
import { siteContent } from '@/data/content';
import { NAV_SECTION_IDS, navigationItems, type NavItem } from '@/data/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const {
    isReady,
    scrollToSection,
    scrollToTop,
    consumePendingFocusId,
    setIsMobileMenuOpen,
    navigateToEnquiry,
  } = useSmoothScroll();
  const observedActiveId = useActiveSection(NAV_SECTION_IDS);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lockedSectionId, setLockedSectionId] = useState<string | null>(null);
  const handledRouteHashRef = useRef<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const restoreFocusOnCloseRef = useRef(false);

  const activeSectionId = isHome ? (lockedSectionId ?? observedActiveId) : null;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(mobileMenuOpen);
  }, [mobileMenuOpen, setIsMobileMenuOpen]);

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
    if (!mobileMenuOpen) {
      if (restoreFocusOnCloseRef.current) {
        restoreFocusOnCloseRef.current = false;
        window.requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const getTrapElements = (): HTMLElement[] => {
      const container = drawerRef.current;
      const drawerFocusable = container
        ? Array.from(
            container.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];
      return menuButtonRef.current ? [menuButtonRef.current, ...drawerFocusable] : drawerFocusable;
    };

    const firstDrawerLink = drawerRef.current?.querySelector<HTMLElement>('a[href]');
    const focusTimer = window.setTimeout(() => {
      firstDrawerLink?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        restoreFocusOnCloseRef.current = true;
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = getTrapElements();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && (active === first || !focusable.includes(active as HTMLElement))) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (active === last || !focusable.includes(active as HTMLElement))
      ) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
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
      restoreFocusOnCloseRef.current = false;
      navigateToEnquiry({
        onStart: () => {
          setMobileMenuOpen(false);
          if (isHome) {
            setLockedSectionId('contact');
          }
        },
        onComplete: () => {
          setLockedSectionId(null);
        },
      });
    },
    [isHome, navigateToEnquiry]
  );

  const { brand, navigation, mobileEnquiry, contact } = siteContent;
  const { digits: whatsAppDigits, displayText: whatsAppDisplay } = formatWhatsAppConfig(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    contact.whatsappPlaceholder
  );

  const headerInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 };
  const headerAnimate = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <>
      <motion.header
        initial={headerInitial}
        animate={headerAnimate}
        transition={{ duration: 0.6, ease: COVENANT_EASE }}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
          scrolled
            ? 'border-b border-hairline bg-ink-900/95 backdrop-blur-md'
            : 'border-b border-hairline-subtle bg-ink-900/80 bg-nav-gold-glow backdrop-blur-sm lg:bg-ink-900/50 lg:backdrop-blur-none'
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[58px] max-w-[1320px] items-center justify-between px-5 md:h-16 md:px-8 lg:h-20 lg:px-14"
        >
          <a
            href={isHome ? '#home' : '/#home'}
            onClick={handleLogoClick}
            className="group flex shrink-0 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-900"
          >
            <span className="font-serif text-lg font-normal leading-none tracking-[0.16em] text-gold-300 transition-colors group-hover:text-gold-200 min-[390px]:tracking-[0.22em] sm:text-[21px]">
              {brand.name}
            </span>
            <span className="mt-1.5 font-sans text-[7.5px] font-medium uppercase leading-none tracking-[0.2em] text-muted min-[390px]:text-[8px] min-[390px]:tracking-[0.28em]">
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

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={isHome ? navigation.ctaHref : `/${navigation.ctaHref}`}
              onClick={handleInquireClick}
              className="group inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[2px] bg-gold-cta px-[14px] font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-900 shadow-gold-btn transition-shadow duration-300 hover:bg-gold-cta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
            >
              <span>{mobileEnquiry.topBarCtaLabel}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                strokeWidth={2.2}
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => {
                if (mobileMenuOpen) {
                  restoreFocusOnCloseRef.current = true;
                  setMobileMenuOpen(false);
                } else {
                  setMobileMenuOpen(true);
                }
              }}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-hairline bg-ink-800/70 text-gold-300 transition-colors hover:border-gold-400 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <span className="relative flex h-4 w-5 flex-col items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  animate={mobileMenuOpen ? { y: 0, rotate: 45 } : { y: -5, rotate: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: COVENANT_EASE }}
                  className="absolute block h-[1.5px] w-5 bg-current"
                />
                <motion.span
                  aria-hidden="true"
                  animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: COVENANT_EASE }}
                  className="absolute block h-[1.5px] w-5 bg-current"
                />
                <motion.span
                  aria-hidden="true"
                  animate={mobileMenuOpen ? { y: 0, rotate: -45 } : { y: 5, rotate: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: COVENANT_EASE }}
                  className="absolute block h-[1.5px] w-5 bg-current"
                />
              </span>
            </button>
          </div>
        </nav>
        {isHome && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="pointer-events-none h-[2px] w-full origin-left bg-gold-400/80 md:hidden"
          />
        )}
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: COVENANT_EASE }}
            style={{
              paddingTop: 'calc(5rem + env(safe-area-inset-top))',
              paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))',
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-resources-surface px-5 md:px-8 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-about-gold-glow"
            />

            <ul className="relative z-10 space-y-1">
              {navigationItems.map((item, index) => {
                const isActive = activeSectionId === item.sectionId;
                return (
                  <motion.li
                    key={item.sectionId}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.15 : 0.38,
                      delay: prefersReducedMotion ? 0 : index * 0.04,
                      ease: COVENANT_EASE,
                    }}
                  >
                    <a
                      href={isHome ? item.href : `/${item.href}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => {
                        restoreFocusOnCloseRef.current = false;
                        navigateToItem(event, item);
                      }}
                      className={cn(
                        'flex min-h-[52px] items-center justify-between border-b border-hairline-subtle py-3 font-serif text-[28px] leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                        isActive ? 'text-gold-400' : 'text-primary/80 hover:text-gold-300'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-px w-8 bg-gold-400" aria-hidden="true" />}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="relative z-10 space-y-3 pt-6">
              <GoldButton
                href={isHome ? navigation.ctaHref : `/${navigation.ctaHref}`}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                  restoreFocusOnCloseRef.current = false;
                  handleInquireClick(event);
                }}
                className="min-h-[48px] w-full"
              >
                {navigation.ctaLabel}
              </GoldButton>

              {whatsAppDigits && (
                <a
                  href={`https://wa.me/${whatsAppDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center font-sans text-sm text-muted underline decoration-gold-400/40 underline-offset-4 transition-colors hover:text-gold-300"
                >
                  {contact.whatsappLabel}: {whatsAppDisplay}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
