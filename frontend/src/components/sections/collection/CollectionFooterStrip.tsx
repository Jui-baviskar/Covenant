'use client';

import { Divider } from '@/components/ui/Divider';
import { Reveal } from '@/components/ui/Reveal';
import { collectionContent } from '@/data/products';

export function CollectionFooterStrip() {
  const { footerStrip } = collectionContent;

  return (
    <div className="mt-12 md:mt-16">
      <Divider trigger="inView" />

      <div className="grid grid-cols-1 gap-8 pt-10 md:grid-cols-12 md:items-start md:gap-10 md:pt-12">
        <Reveal trigger="inView" delay={0.1} yOffset={20} className="md:col-span-5">
          <p className="font-sans text-label-xs font-medium uppercase text-gold-400">
            {footerStrip.label}
          </p>

          <h3 className="mt-3 font-serif text-display-strip font-normal text-primary">
            <span className="block">{footerStrip.headingLines[0]}</span>
            <span className="block">{footerStrip.headingLines[1]}</span>
          </h3>

          <p className="mt-3 font-sans text-sm leading-relaxed text-muted lg:text-xs">
            {footerStrip.helperText}
          </p>
        </Reveal>

        <Reveal
          trigger="inView"
          delay={0.2}
          yOffset={20}
          className="space-y-3.5 md:col-span-7 md:pl-8 lg:pl-14"
        >
          <p className="max-w-xl font-sans text-[15px] leading-[1.6] text-muted lg:text-sm lg:leading-relaxed">
            {footerStrip.leadParagraph}
          </p>

          <p className="font-sans text-sm font-medium leading-relaxed text-gold-400 lg:text-[13px]">
            {footerStrip.highlightLine}
          </p>

          <p className="font-sans text-sm leading-relaxed text-muted lg:text-[13px]">
            {footerStrip.supportingLine}
          </p>
        </Reveal>
      </div>
    </div>
  );
}
