'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { CollectionFooterStrip } from '@/components/sections/collection/CollectionFooterStrip';
import {
  FeaturedImage,
  type FeaturedPreloadItem,
} from '@/components/sections/collection/FeaturedImage';
import { MobileCollection } from '@/components/sections/collection/MobileCollection';
import { ProductCard } from '@/components/sections/collection/ProductCard';
import { ProductDetail } from '@/components/sections/collection/ProductDetail';
import { ProductDetailView } from '@/components/sections/collection/ProductDetailView';
import { NAVBAR_HEIGHT } from '@/data/navigation';
import { collectionContent, products } from '@/data/products';
import { COVENANT_EASE } from '@/lib/motion';

function getGridColumnCount(): number {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 768) return 3;
  return 2;
}

function parseProductIdFromHash(hash: string): string | null {
  const cleaned = hash.replace(/^#/, '');
  const prefix = 'products/';
  if (!cleaned.startsWith(prefix)) return null;
  const candidateId = cleaned.slice(prefix.length);
  return products.some((item) => item.id === candidateId) ? candidateId : null;
}

export function Collection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToSection, setActiveDetailProduct } = useSmoothScroll();

  const defaultProductId = products[0]?.id ?? 'turmeric';
  const [activeProductId, setActiveProductId] = useState<string>(defaultProductId);
  const [detailProductId, setDetailProductId] = useState<string | null>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const contentMeasureRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const arrowButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileViewDetailsRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusProductIdRef = useRef<string | null>(null);

  const activeProduct = products.find((product) => product.id === activeProductId) ?? products[0];
  const detailProduct = detailProductId
    ? (products.find((product) => product.id === detailProductId) ?? null)
    : null;

  const preloadImages = useMemo<FeaturedPreloadItem[]>(
    () =>
      products.reduce<FeaturedPreloadItem[]>((acc, product) => {
        if (product.id !== defaultProductId && product.featuredImage) {
          acc.push({
            id: product.id,
            src: product.featuredImage,
            alt: product.imageAlt,
          });
        }
        return acc;
      }, []),
    [defaultProductId]
  );

  const ensureSectionAligned = useCallback((): void => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const navOffset = window.innerWidth >= 1024 ? NAVBAR_HEIGHT : 64;
    const outOfView = rect.top < navOffset - 12 || rect.top > window.innerHeight * 0.5;
    if (outOfView) {
      scrollToSection('products');
    }
  }, [scrollToSection]);

  const handleOpenDetail = useCallback(
    (productId: string): void => {
      restoreFocusProductIdRef.current = productId;
      setActiveProductId(productId);
      setDetailProductId(productId);
      window.history.pushState({ detailProductId: productId }, '', `#products/${productId}`);
      ensureSectionAligned();
    },
    [ensureSectionAligned]
  );

  const handleCloseDetail = useCallback(
    (updateHistory = true): void => {
      const closingId = detailProductId ?? restoreFocusProductIdRef.current ?? activeProductId;
      restoreFocusProductIdRef.current = closingId;
      setDetailProductId(null);

      if (updateHistory && window.location.hash.startsWith('#products/')) {
        window.history.replaceState(null, '', '#products');
      }

      ensureSectionAligned();
    },
    [activeProductId, detailProductId, ensureSectionAligned]
  );

  // Sync open detail view with shared enquiry bar context
  useEffect(() => {
    if (detailProduct) {
      setActiveDetailProduct({
        id: detailProduct.id,
        name: detailProduct.name,
        shortName: detailProduct.shortName,
      });
    } else {
      setActiveDetailProduct(null);
    }

    return () => {
      setActiveDetailProduct(null);
    };
  }, [detailProduct, setActiveDetailProduct]);

  // Open detail directly on initial load if URL has #products/<id>, and sync browser Back/Forward
  useEffect(() => {
    const initialDetailId = parseProductIdFromHash(window.location.hash);
    if (initialDetailId) {
      setActiveProductId(initialDetailId);
      setDetailProductId(initialDetailId);
    }

    const handlePopState = (): void => {
      const nextDetailId = parseProductIdFromHash(window.location.hash);
      if (nextDetailId) {
        setActiveProductId(nextDetailId);
        setDetailProductId(nextDetailId);
      } else {
        setDetailProductId(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Close detail view on Escape key
  useEffect(() => {
    if (!detailProductId) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCloseDetail();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [detailProductId, handleCloseDetail]);

  // Smoothly track dynamic inner height to prevent layout jump on view swap
  useEffect(() => {
    const element = contentMeasureRef.current;
    if (!element) return;

    const updateHeight = (): void => {
      setMeasuredHeight(element.getBoundingClientRect().height);
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    resizeObserver.observe(element);
    return () => {
      resizeObserver.disconnect();
    };
  }, [detailProductId]);

  const handleGridEntered = (): void => {
    const targetId = restoreFocusProductIdRef.current;
    if (!targetId) return;
    restoreFocusProductIdRef.current = null;
    if (window.innerWidth < 1024) {
      mobileViewDetailsRef.current?.focus({ preventScroll: true });
      return;
    }
    const index = products.findIndex((item) => item.id === targetId);
    if (index >= 0) {
      arrowButtonRefs.current[index]?.focus({ preventScroll: true });
    }
  };

  if (!activeProduct) {
    return null;
  }

  const handleCardKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ): void => {
    const total = products.length;
    const cols = getGridColumnCount();
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % total;
        break;
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + total) % total;
        break;
      case 'ArrowDown':
        nextIndex = currentIndex + cols < total ? currentIndex + cols : currentIndex;
        break;
      case 'ArrowUp':
        nextIndex = currentIndex - cols >= 0 ? currentIndex - cols : currentIndex;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = total - 1;
        break;
      default:
        return;
    }

    if (nextIndex !== null && nextIndex !== currentIndex) {
      event.preventDefault();
      cardRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden bg-collection-surface py-16 md:py-24 lg:scroll-mt-20 lg:py-28"
    >
      {/* Seamless warm gold ambient glow continuing along the right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-collection-gold-glow"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <motion.div
          animate={
            measuredHeight !== null && !prefersReducedMotion
              ? { height: measuredHeight }
              : undefined
          }
          transition={{ duration: 0.45, ease: COVENANT_EASE }}
          className="overflow-hidden"
        >
          <div ref={contentMeasureRef} className="-mt-2 pt-2">
            <AnimatePresence mode="wait" initial={false}>
              {detailProduct ? (
                <ProductDetailView
                  key={`detail-${detailProduct.id}`}
                  product={detailProduct}
                  onBack={() => {
                    handleCloseDetail();
                  }}
                />
              ) : (
                <motion.div
                  key="collection-grid-view"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.25 : 0.4,
                    ease: COVENANT_EASE,
                  }}
                  onAnimationComplete={(definition) => {
                    if (
                      definition &&
                      typeof definition === 'object' &&
                      'opacity' in definition &&
                      definition.opacity === 1
                    ) {
                      handleGridEntered();
                    }
                  }}
                >
                  {/* Mobile & Tablet (<1024px) Tab Layout */}
                  <MobileCollection
                    products={products}
                    activeProductId={activeProduct.id}
                    onSelect={setActiveProductId}
                    onOpenDetail={handleOpenDetail}
                    viewDetailsButtonRef={mobileViewDetailsRef}
                  />

                  {/* Desktop (>=1024px) Interactive Grid Layout */}
                  <div className="hidden lg:block">
                    {/* Top Two-Column Detail & Featured Image */}
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
                      <div className="lg:col-span-5">
                        <ProductDetail product={activeProduct} />
                      </div>

                      <div className="lg:col-span-7">
                        <FeaturedImage
                          productId={activeProduct.id}
                          src={activeProduct.featuredImage}
                          alt={activeProduct.imageAlt}
                          isDefault={activeProduct.id === defaultProductId}
                          preloadImages={preloadImages}
                        />
                      </div>
                    </div>

                    {/* Middle 8-Card Interactive Product Grid */}
                    <div
                      role="group"
                      aria-label={collectionContent.gridAriaLabel}
                      className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:mt-12 lg:grid-cols-4"
                    >
                      {products.map((product, index) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          isActive={product.id === activeProduct.id}
                          index={index}
                          onSelect={setActiveProductId}
                          onOpenDetail={handleOpenDetail}
                          onKeyDown={handleCardKeyDown}
                          buttonRef={(el) => {
                            cardRefs.current[index] = el;
                          }}
                          arrowButtonRef={(el) => {
                            arrowButtonRefs.current[index] = el;
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom Hairline & Sourcing Strip */}
        <CollectionFooterStrip />
      </div>
    </section>
  );
}
