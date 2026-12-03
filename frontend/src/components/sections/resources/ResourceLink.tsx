'use client';

import { ArrowUpRight, FileText } from 'lucide-react';
import { Divider } from '@/components/ui/Divider';
import { Reveal } from '@/components/ui/Reveal';
import type { ResourceItem } from '@/types';

interface ResourceLinkProps {
  item: ResourceItem;
  delay?: number;
  isLast?: boolean;
  trigger?: 'mount' | 'inView';
}

export function ResourceLink({
  item,
  delay = 0.25,
  isLast = false,
  trigger = 'inView',
}: ResourceLinkProps) {
  const isExternalOrPdf = item.href.startsWith('http') || item.href.toLowerCase().endsWith('.pdf');
  const isPlaceholder = item.href === '#';

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      event.preventDefault();
    }
  };

  return (
    <li>
      <Reveal trigger={trigger} delay={delay} yOffset={14}>
        <div className="group">
          <Divider
            trigger={trigger}
            delay={delay}
            className="transition-colors duration-300 group-hover:bg-gold-400/50"
          />

          <a
            href={item.href}
            onClick={handleClick}
            target={isExternalOrPdf ? '_blank' : undefined}
            rel={isExternalOrPdf ? 'noopener noreferrer' : undefined}
            aria-label={
              isExternalOrPdf
                ? `${item.title} (${item.meta}, opens in a new tab)`
                : `${item.title}, ${item.meta}`
            }
            className="flex items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400/70"
          >
            <FileText
              className="h-[18px] w-[18px] shrink-0 text-muted/80 transition-colors duration-300 group-hover:text-gold-400"
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <span className="min-w-0 flex-1">
              <span className="block font-sans text-[15px] font-medium leading-snug text-primary transition-colors duration-300 group-hover:text-gold-400 sm:text-base">
                {item.title}
              </span>
              <span className="mt-1 block font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted/75">
                {item.meta}
              </span>
            </span>

            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-gold-400 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>

          {isLast && (
            <Divider
              trigger={trigger}
              delay={delay + 0.06}
              className="transition-colors duration-300 group-hover:bg-gold-400/50"
            />
          )}
        </div>
      </Reveal>
    </li>
  );
}
