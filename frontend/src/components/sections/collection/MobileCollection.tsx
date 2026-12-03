'use client';

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import Image, { getImageProps } from 'next/image';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { collectionContent } from '@/data/products';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Product } from '@/types/product';

interface MobileCollectionProps {
  products: Product[];
  activeProductId: string;
  onSelect: (id: string) => void;
  onOpenDetail: (id: string) => void;
  viewDetailsButtonRef?: React.Ref<HTMLButtonElement>;
}

const MOBILE_IMAGE_SIZES = '(max-width: 767px) calc(100vw - 40px), 720px';
const MOBILE_IMAGE_QUALITY = 85;
const SWIPE_DISTANCE_PX = 60;
const SWIPE_VELOCITY = 420;

export function MobileCollection({
  products,
  activeProductId,
  onSelect,
  onOpenDetail,
  viewDetailsButtonRef,
}: MobileCollectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [direction, setDirection] = useState<1 | -1>(1);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasMountedRef = useRef(false);

  const activeIndex = Math.max(
    0,
    products.findIndex((item) => item.id === activeProductId)
  );
  const activeProduct = products[activeIndex] ?? products[0];
  const total = products.length;

  // Smoothly scroll the selected pill horizontally to the center of the tab bar
  useEffect(() => {
    const tabList = tabListRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!tabList || !activeTab) return;

    const targetScrollLeft =
      activeTab.offsetLeft - tabList.clientWidth / 2 + activeTab.clientWidth / 2;
    const clampedLeft = Math.max(0, targetScrollLeft);

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      tabList.scrollTo({ left: clampedLeft, behavior: 'auto' });
      return;
    }

    tabList.scrollTo({
      left: clampedLeft,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeIndex, prefersReducedMotion]);

  // Preload neighbouring product images for instant tab switching & swiping
  useEffect(() => {
    if (total === 0) return;
    if (window.innerWidth >= 1024) return;

    const neighbourIndices = new Set<number>();
    if (activeIndex > 0) neighbourIndices.add(activeIndex - 1);
    if (activeIndex < total - 1) neighbourIndices.add(activeIndex + 1);

    for (const idx of neighbourIndices) {
      const candidate = products[idx];
      if (!candidate) continue;
      const src = candidate.featuredImage ?? candidate.image;
      const { props } = getImageProps({
        src,
        alt: candidate.imageAlt,
        fill: true,
        sizes: MOBILE_IMAGE_SIZES,
        quality: MOBILE_IMAGE_QUALITY,
      });

      const img = new window.Image();
      if (props.sizes) img.sizes = props.sizes;
      if (props.srcSet) img.srcset = props.srcSet;
      img.src = props.src;
    }
  }, [activeIndex, products, total]);

  if (!activeProduct) {
    return null;
  }

  const selectByIndex = (nextIndex: number, dir: 1 | -1): void => {
    const nextProduct = products[nextIndex];
    if (!nextProduct) return;
    setDirection(dir);
    onSelect(nextProduct.id);
  };

  const handleTabClick = (index: number, id: string): void => {
    if (id === activeProduct.id) return;
    setDirection(index >= activeIndex ? 1 : -1);
    onSelect(id);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null && nextIndex !== index) {
      event.preventDefault();
      const nextDir: 1 | -1 = nextIndex > index ? 1 : -1;
      selectByIndex(nextIndex, nextDir);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo): void => {
    if (info.offset.x <= -SWIPE_DISTANCE_PX || info.velocity.x <= -SWIPE_VELOCITY) {
      if (activeIndex < total - 1) {
        selectByIndex(activeIndex + 1, 1);
      }
      return;
    }

    if (info.offset.x >= SWIPE_DISTANCE_PX || info.velocity.x >= SWIPE_VELOCITY) {
      if (activeIndex > 0) {
        selectByIndex(activeIndex - 1, -1);
      }
    }
  };

  const handlePrevChevron = (): void => {
    const nextIndex = (activeIndex - 1 + total) % total;
    selectByIndex(nextIndex, -1);
  };

  const handleNextChevron = (): void => {
    const nextIndex = (activeIndex + 1) % total;
    selectByIndex(nextIndex, 1);
  };

  const detailBullets = [
    activeProduct.details.flavour,
    `Origin: ${activeProduct.details.origin}`,
    `Packaging: ${activeProduct.details.packaging}`,
  ];

  const slideOffset = prefersReducedMotion ? 0 : 28 * direction;

  return (
    <div className="lg:hidden">
      {/* Header */}
      <div>
        <SectionLabel text={collectionContent.label} trigger="inView" />
        <h2 className="mt-4 font-serif text-[clamp(1.875rem,6vw,2.25rem)] font-normal leading-[1.12] text-primary [text-wrap:balance]">
          {collectionContent.heading}
        </h2>
      </div>

      {/* Scrollable Pill Tab Bar with subtle edge fades */}
      <div className="relative -mx-5 mt-6 md:-mx-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#0E191B] to-transparent md:w-8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-[#101E20] to-transparent md:w-8"
        />

        <div
          ref={tabListRef}
          role="tablist"
          aria-label={collectionContent.gridAriaLabel}
          className="scrollbar-none flex items-center gap-2 overflow-x-auto px-5 py-1 [scroll-snap-type:x_proximity] md:px-8"
        >
          {products.map((product, index) => {
            const isActive = product.id === activeProduct.id;
            const pillLabel = product.shortName ?? product.name;

            return (
              <button
                key={product.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`mobile-tab-${product.id}`}
                aria-selected={isActive}
                aria-controls={`mobile-panel-${product.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => {
                  handleTabClick(index, product.id);
                }}
                onKeyDown={(event) => {
                  handleTabKeyDown(event, index);
                }}
                className={cn(
                  'inline-flex h-[44px] shrink-0 snap-center items-center justify-center whitespace-nowrap rounded-full px-4 font-sans text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900',
                  isActive
                    ? 'border border-transparent bg-gold-cta font-medium text-ink-900 shadow-sm'
                    : 'border border-[rgba(232,200,117,0.35)] bg-transparent text-primary/85 hover:border-gold-400 hover:text-gold-300'
                )}
              >
                {pillLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Product Panel (Swipeable) */}
      <div className="mt-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProduct.id}
            id={`mobile-panel-${activeProduct.id}`}
            role="tabpanel"
            aria-labelledby={`mobile-tab-${activeProduct.id}`}
            drag={prefersReducedMotion ? false : 'x'}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{
              left: activeIndex === total - 1 ? 0.16 : 0.38,
              right: activeIndex === 0 ? 0.16 : 0.38,
            }}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: slideOffset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -slideOffset }}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.38,
              ease: COVENANT_EASE,
            }}
            className="touch-pan-y select-none"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-[rgba(232,200,117,0.2)] bg-featured-placeholder">
              <Image
                src={activeProduct.featuredImage ?? activeProduct.image}
                alt={activeProduct.imageAlt}
                fill
                priority={activeIndex === 0}
                quality={MOBILE_IMAGE_QUALITY}
                sizes={MOBILE_IMAGE_SIZES}
                draggable={false}
                className="pointer-events-none object-cover object-center"
              />
            </div>

            <div className="mt-5">
              <h3 className="font-serif text-[30px] font-normal leading-tight text-primary [text-wrap:balance]">
                {activeProduct.name}
              </h3>

              <p className="mt-2 font-serif text-[18px] italic leading-snug text-cream">
                {activeProduct.tagline}
              </p>

              <ul className="mt-4 space-y-2.5">
                {detailBullets.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 font-sans text-[15px] leading-[1.6] text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls: View details button + Counter & Wrapping Chevrons */}
      <div className="mt-6 space-y-4">
        <button
          ref={viewDetailsButtonRef}
          type="button"
          onClick={() => {
            onOpenDetail(activeProduct.id);
          }}
          className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-gold-400/75 bg-transparent px-6 font-sans text-[15px] font-medium text-gold-300 transition-colors duration-300 hover:border-gold-400 hover:bg-gold-400/10 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
        >
          <span>View details</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
            strokeWidth={1.75}
          />
        </button>

        <div className="flex items-center justify-between pt-1">
          <span
            aria-live="polite"
            className="font-sans text-sm font-medium tabular-nums text-muted"
          >
            {activeIndex + 1} / {total}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevChevron}
              aria-label="Previous product"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(232,200,117,0.35)] bg-ink-900/50 text-primary transition-colors duration-200 hover:border-gold-400 hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNextChevron}
              aria-label="Next product"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(232,200,117,0.35)] bg-ink-900/50 text-primary transition-colors duration-200 hover:border-gold-400 hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
