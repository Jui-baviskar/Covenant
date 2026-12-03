'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Divider } from '@/components/ui/Divider';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { collectionContent } from '@/data/products';
import { COVENANT_EASE } from '@/lib/motion';
import type { Product } from '@/types/product';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const prefersReducedMotion = useReducedMotion();

  const detailInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
  const detailAnimate = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
  const detailExit = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 };

  const bulletItems = [
    product.details.flavour,
    `Origin: ${product.details.origin}`,
    `Packaging: ${product.details.packaging}`,
  ];

  return (
    <div className="flex flex-col justify-center">
      <SectionLabel text={collectionContent.label} trigger="inView" />

      <Reveal trigger="inView" delay={0.1} yOffset={20}>
        <h2 className="mt-4 font-serif text-display-collection font-normal text-primary">
          {collectionContent.heading}
        </h2>
      </Reveal>

      <div className="mt-4 w-10">
        <Divider trigger="inView" delay={0.2} className="bg-gold-400" />
      </div>

      <div aria-live="polite" className="mt-6 min-h-[140px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            initial={detailInitial}
            animate={detailAnimate}
            exit={detailExit}
            transition={{ duration: 0.45, ease: COVENANT_EASE }}
          >
            <h3 className="font-serif text-display-product font-normal text-primary">
              {product.name}
            </h3>

            <ul className="mt-3.5 space-y-2">
              {bulletItems.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 font-sans text-[13px] leading-relaxed text-muted sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-400"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
