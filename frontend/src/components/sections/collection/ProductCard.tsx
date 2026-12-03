'use client';

import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import type { KeyboardEvent, Ref } from 'react';
import { COVENANT_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  isActive: boolean;
  index: number;
  onSelect: (id: string) => void;
  onOpenDetail: (id: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void;
  buttonRef?: Ref<HTMLButtonElement>;
  arrowButtonRef?: Ref<HTMLButtonElement>;
}

export function ProductCard({
  product,
  isActive,
  index,
  onSelect,
  onOpenDetail,
  onKeyDown,
  buttonRef,
  arrowButtonRef,
}: ProductCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const cardInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 };
  const cardVisible = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={cardInitial}
      whileInView={cardVisible}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.75,
        delay: index * 0.08,
        ease: COVENANT_EASE,
      }}
      whileHover={!isActive && !prefersReducedMotion ? { y: -4 } : undefined}
      className="group relative aspect-[1.35/1] w-full"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-pressed={isActive}
        onClick={() => {
          onSelect(product.id);
        }}
        onKeyDown={(event) => {
          onKeyDown(event, index);
        }}
        className={cn(
          'relative block h-full w-full overflow-hidden rounded-[14px] border text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900',
          isActive
            ? 'border-cream bg-cream'
            : 'border-card-border bg-ink-900 group-hover:border-gold-400'
        )}
      >
        {/* Photo Container: full-bleed when inactive, top ~46% strip when active */}
        <motion.div
          initial={false}
          animate={{ height: isActive ? '46%' : '100%' }}
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.5,
            ease: COVENANT_EASE,
          }}
          className="absolute inset-x-0 top-0 overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className={cn(
              'object-cover transition-transform duration-500 ease-out',
              !isActive && !prefersReducedMotion && 'group-hover:scale-[1.06]'
            )}
          />
          <div
            aria-hidden="true"
            className={cn(
              'absolute inset-0 bg-card-scrim transition-opacity duration-300',
              isActive ? 'opacity-0' : 'opacity-100'
            )}
          />
        </motion.div>

        {/* Card Copy */}
        <div className="relative z-10 flex h-full flex-col justify-end p-3 pr-11 sm:p-4 sm:pr-14 lg:p-5 lg:pr-16">
          <div className="min-w-0">
            <span
              className={cn(
                'block font-serif text-[clamp(0.95rem,1.4vw,1.3rem)] font-normal leading-tight transition-colors duration-300',
                isActive ? 'text-ink-900' : 'text-primary'
              )}
            >
              {product.name}
            </span>
            <span
              className={cn(
                'mt-1 block font-serif text-[clamp(0.6875rem,0.9vw,0.78rem)] italic leading-snug transition-colors duration-300',
                isActive ? 'text-cream-muted' : 'text-muted'
              )}
            >
              {product.tagline}
            </span>
          </div>
        </div>
      </button>

      {/* Independent Action Arrow Button (opens Product Details view) */}
      <button
        ref={arrowButtonRef}
        type="button"
        aria-label={`View ${product.name} details`}
        onClick={(event) => {
          event.stopPropagation();
          onOpenDetail(product.id);
        }}
        className={cn(
          'group/arrow absolute bottom-3 right-3 z-20 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900 sm:bottom-4 sm:right-4 sm:h-8 sm:w-8 lg:bottom-5 lg:right-5',
          isActive
            ? 'border-ink-900/60 bg-transparent text-ink-900 hover:border-gold-400 hover:bg-gold-cta'
            : 'border-primary/45 bg-transparent text-primary group-hover:border-gold-400 group-hover:bg-gold-cta group-hover:text-ink-900'
        )}
      >
        <ArrowRight
          aria-hidden="true"
          className={cn(
            'h-3.5 w-3.5 transition-transform duration-300',
            !prefersReducedMotion && 'group-hover/arrow:translate-x-[3px]'
          )}
          strokeWidth={1.75}
        />
      </button>
    </motion.div>
  );
}
