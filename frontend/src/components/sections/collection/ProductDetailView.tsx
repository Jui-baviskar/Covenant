'use client';

import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { GoldButton } from '@/components/ui/GoldButton';
import { WaveDivider } from '@/components/ui/WaveDivider';
import { siteContent } from '@/data/content';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { DetailImagePosition, Product } from '@/types/product';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
}

const OBJECT_POSITION_CLASSES: Record<DetailImagePosition, string> = {
  center: 'object-center',
  'center left': 'object-left',
  'center right': 'object-right',
  top: 'object-top',
  bottom: 'object-bottom',
};

export function ProductDetailView({ product, onBack }: ProductDetailViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { collectionDetail } = siteContent;
  const headingId = `product-detail-heading-${product.id}`;

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [product.id]);

  const containerVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0.9 },
    visible: {
      ...(prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }),
      transition: {
        duration: prefersReducedMotion ? 0.35 : 0.8,
        ease: COVENANT_EASE,
      },
    },
    exit: prefersReducedMotion
      ? {
          opacity: 0,
          transition: { duration: 0.25, ease: COVENANT_EASE },
        }
      : {
          clipPath: 'inset(0% 0% 0% 100%)',
          opacity: 0,
          transition: { duration: 0.5, ease: COVENANT_EASE },
        },
  };

  const photoScaleVariants: Variants = {
    hidden: prefersReducedMotion ? {} : { scale: 1.1 },
    visible: {
      ...(prefersReducedMotion ? {} : { scale: 1 }),
      transition: {
        duration: 0.95,
        ease: COVENANT_EASE,
      },
    },
  };

  const textItemVariants = (delay: number): Variants => ({
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      ...(prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }),
      transition: {
        duration: prefersReducedMotion ? 0.3 : 0.65,
        delay: prefersReducedMotion ? 0 : delay,
        ease: COVENANT_EASE,
      },
    },
  });

  const imageCandidates = useMemo(() => {
    const candidates = [product.detailImage, product.featuredImage, product.image].filter(
      (value): value is string => Boolean(value)
    );
    return Array.from(new Set(candidates));
  }, [product.detailImage, product.featuredImage, product.image]);

  const [fallbackState, setFallbackState] = useState<{ productId: string; index: number }>({
    productId: product.id,
    index: 0,
  });

  const candidateIndex = fallbackState.productId === product.id ? fallbackState.index : 0;
  const detailImageSrc = imageCandidates[candidateIndex] ?? product.image;
  const detailImageAlt = product.detailImageAlt ?? product.imageAlt;
  const detailImagePosition = product.detailImagePosition ?? 'center';
  const detailTagline = product.detailTagline ?? product.tagline;
  const noteText = product.detailNote ?? collectionDetail.defaultDetailNote;

  return (
    <motion.section
      aria-labelledby={headingId}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative overflow-hidden rounded-[16px] border border-gold-border-subtle bg-ink-900 shadow-md lg:shadow-warehouse-frame"
    >
      <div className="grid grid-cols-1 md:min-h-[430px] md:grid-cols-2 lg:aspect-[2/1]">
        {/* Left Half: Full-Bleed Product Photograph */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[16px] md:aspect-auto md:h-full md:rounded-t-none">
          <motion.div variants={photoScaleVariants} className="relative h-full w-full">
            <Image
              src={detailImageSrc}
              alt={detailImageAlt}
              fill
              quality={95}
              sizes="(max-width: 767px) 100vw, 50vw"
              onError={() => {
                setFallbackState((prev) => {
                  const current = prev.productId === product.id ? prev.index : 0;
                  return {
                    productId: product.id,
                    index: current + 1 < imageCandidates.length ? current + 1 : current,
                  };
                });
              }}
              className={cn('object-cover', OBJECT_POSITION_CLASSES[detailImagePosition])}
            />
          </motion.div>

          {/* Soft inner shadow along the right edge blending into the dark panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-detail-photo-blend md:block"
          />
        </div>

        {/* Right Half: Dark Teal-Black Panel + Warm Gold Glow + Consistent Right/Bottom-Right Wave */}
        <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-detail-panel p-6 md:p-8 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-detail-gold-glow"
          />

          <WaveDivider
            animateDraw={false}
            className="pointer-events-none absolute -right-12 bottom-0 z-0 w-[115%] opacity-15 md:-right-16 md:opacity-25 lg:opacity-35"
            svgClassName="h-20 w-full md:h-24"
          />

          {/* Top Content Group */}
          <div className="relative z-10">
            <motion.p
              variants={textItemVariants(0.14)}
              className="font-sans text-label-xs font-medium uppercase text-gold-400"
            >
              {collectionDetail.eyebrow}
            </motion.p>

            <motion.h3
              ref={headingRef}
              id={headingId}
              tabIndex={-1}
              variants={textItemVariants(0.22)}
              className="mt-4 font-serif text-display-detail font-normal text-primary outline-none [text-wrap:balance]"
            >
              {product.name}
            </motion.h3>

            <motion.p
              variants={textItemVariants(0.3)}
              className="mt-5 font-serif text-detail-tagline italic text-cream"
            >
              {detailTagline}
            </motion.p>

            <motion.p
              variants={textItemVariants(0.38)}
              className="mt-4 max-w-md font-sans text-[15px] leading-[1.6] text-primary/85 md:text-base"
            >
              {product.description}
            </motion.p>
          </div>

          {/* Bottom Content Group */}
          <div className="relative z-10 flex flex-col items-start gap-6">
            <motion.p
              variants={textItemVariants(0.46)}
              className="max-w-sm font-sans text-sm leading-relaxed text-muted lg:text-[13px]"
            >
              {noteText}
            </motion.p>

            <motion.div variants={textItemVariants(0.54)} className="w-full md:w-auto">
              <GoldButton
                type="button"
                rounded="pill"
                showArrow={false}
                onClick={onBack}
                leftIcon={
                  <ArrowLeft
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                    strokeWidth={1.75}
                  />
                }
                className="min-h-[48px] w-full font-serif text-sm tracking-normal md:w-auto lg:min-h-0"
              >
                {collectionDetail.backButtonLabel}
              </GoldButton>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
