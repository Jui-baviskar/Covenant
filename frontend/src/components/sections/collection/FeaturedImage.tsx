'use client';

import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import Image, { getImageProps } from 'next/image';
import { useEffect } from 'react';
import { collectionContent } from '@/data/products';
import { COVENANT_EASE, MOTION_DURATION } from '@/lib/motion';

export interface FeaturedPreloadItem {
  id: string;
  src: string;
  alt: string;
}

interface FeaturedImageProps {
  productId: string;
  src?: string;
  alt: string;
  isDefault?: boolean;
  preloadImages?: FeaturedPreloadItem[];
}

const FEATURED_SIZES = '(min-width: 1024px) 55vw, 100vw';
const FEATURED_QUALITY = 90;

export function FeaturedImage({
  productId,
  src,
  alt,
  isDefault = false,
  preloadImages = [],
}: FeaturedImageProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (preloadImages.length === 0) return;
    if (window.innerWidth < 1024) return;

    let cancelled = false;
    let idleHandle: number | undefined;
    let timerHandle: number | undefined;

    const runPreload = (): void => {
      if (cancelled) return;
      for (const item of preloadImages) {
        const { props } = getImageProps({
          src: item.src,
          alt: item.alt,
          fill: true,
          sizes: FEATURED_SIZES,
          quality: FEATURED_QUALITY,
        });

        const preloader = new window.Image();
        if (props.sizes) {
          preloader.sizes = props.sizes;
        }
        if (props.srcSet) {
          preloader.srcset = props.srcSet;
        }
        preloader.src = props.src;
      }
    };

    const schedulePreload = (): void => {
      if (cancelled) return;
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(runPreload, { timeout: 2000 });
      } else {
        timerHandle = window.setTimeout(runPreload, 400);
      }
    };

    if (document.readyState === 'complete') {
      schedulePreload();
    } else {
      window.addEventListener('load', schedulePreload, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', schedulePreload);
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== undefined) {
        window.clearTimeout(timerHandle);
      }
    };
  }, [preloadImages]);

  const containerRevealVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0.85 },
    visible: {
      ...(prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }),
      transition: {
        duration: MOTION_DURATION.slow,
        ease: COVENANT_EASE,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="w-full"
    >
      <motion.div
        variants={containerRevealVariants}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-bl-[48px] rounded-br-[12px] rounded-tl-[48px] rounded-tr-[12px] border border-gold-border-subtle bg-featured-placeholder lg:aspect-[16/9.4] lg:rounded-bl-[120px] lg:rounded-tl-[120px]"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {src ? (
            <motion.div
              key={productId}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.08, clipPath: 'inset(0% 0% 0% 100%)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
              }
              exit={{
                opacity: 0,
                transition: { duration: 0.5, ease: COVENANT_EASE },
              }}
              transition={{
                duration: prefersReducedMotion ? 0.35 : 0.9,
                ease: COVENANT_EASE,
              }}
              className="absolute inset-0 h-full w-full transform-gpu will-change-transform"
            >
              <motion.div
                className="relative h-full w-full"
                animate={prefersReducedMotion ? undefined : { scale: [1, 1.04] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 12,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut',
                      }
                }
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  priority={isDefault}
                  quality={FEATURED_QUALITY}
                  sizes={FEATURED_SIZES}
                  className="object-cover object-center"
                />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.4, ease: COVENANT_EASE } }}
              transition={{ duration: 0.4, ease: COVENANT_EASE }}
              className="absolute inset-0 flex h-full w-full items-center justify-center"
            >
              <span className="font-sans text-label-xs uppercase tracking-[0.22em] text-muted/45">
                {collectionContent.featuredPlaceholderLabel}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle left-edge dark blend into the section background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-featured-left-fade"
        />
      </motion.div>
    </motion.div>
  );
}
