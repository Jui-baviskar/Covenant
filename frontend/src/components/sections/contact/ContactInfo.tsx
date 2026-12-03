'use client';

import { MapPin, MessageCircle } from 'lucide-react';
import { Divider } from '@/components/ui/Divider';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { siteContent } from '@/data/content';

export function formatWhatsAppConfig(
  raw: string | undefined,
  placeholder: string
): { digits: string | null; displayText: string } {
  const digits = (raw ?? '').replace(/\D/g, '');
  if (!digits) {
    return { digits: null, displayText: placeholder };
  }

  if (digits.startsWith('91') && digits.length === 12) {
    return {
      digits,
      displayText: `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`,
    };
  }

  return {
    digits,
    displayText: `+${digits}`,
  };
}

export function ContactHeader() {
  const { contact } = siteContent;

  return (
    <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
      <SectionLabel
        text={contact.label}
        trigger="inView"
        tone="light"
        color="#1F4E86"
        lineColor="#B8923A"
      />

      <RevealText
        as="h2"
        lines={contact.headlineLines}
        trigger="inView"
        baseDelay={0.1}
        stagger={0.12}
        tone="light"
        color="#1A1A1A"
        style={{
          fontSize: 'clamp(1.75rem, 4vw, 3.5rem)',
          lineHeight: 1.06,
          letterSpacing: '-0.015em',
        }}
        className="mt-5 [text-wrap:balance]"
      />

      <Reveal trigger="inView" delay={0.28} yOffset={16}>
        <p
          className="mt-5 max-w-[44ch] font-sans text-[15px] leading-[1.6] sm:text-base md:mt-6"
          style={{ color: '#2B2B2B' }}
        >
          <span className="md:hidden">{contact.shortText ?? contact.description}</span>
          <span className="hidden md:inline">{contact.description}</span>
        </p>
      </Reveal>
    </div>
  );
}

export function ContactDetails() {
  const { contact } = siteContent;
  const { digits, displayText } = formatWhatsAppConfig(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    contact.whatsappPlaceholder
  );

  const whatsAppRow = (
    <div className="inline-flex items-start gap-4">
      <span
        aria-hidden="true"
        className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center"
      >
        <MessageCircle className="h-[18px] w-[18px]" style={{ color: '#25D366' }} strokeWidth={2} />
      </span>

      <span className="flex flex-col">
        <span
          className="font-sans text-[11px] font-medium uppercase tracking-[0.16em]"
          style={{ color: '#5A5A5A' }}
        >
          {contact.whatsappLabel}
        </span>
        <span
          className="mt-1 font-serif text-[20px] font-normal leading-snug tracking-tight md:text-[22px]"
          style={{ color: '#1A1A1A' }}
        >
          {displayText}
        </span>
      </span>
    </div>
  );

  return (
    <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
      <Divider
        trigger="inView"
        delay={0.36}
        color="rgba(184, 146, 58, 0.35)"
        className="my-6 md:my-8"
      />

      <Reveal trigger="inView" delay={0.44} yOffset={16}>
        {digits ? (
          <a
            href={`https://wa.me/${digits}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message us on WhatsApp at ${displayText} (opens in a new tab)`}
            className="inline-flex min-h-[44px] items-center rounded-[2px] transition-opacity duration-200 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8923A]"
          >
            {whatsAppRow}
          </a>
        ) : (
          whatsAppRow
        )}
      </Reveal>

      <Reveal trigger="inView" delay={0.54} yOffset={16} className="mt-6 md:mt-7">
        <div className="inline-flex items-start gap-4">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center"
          >
            <MapPin className="h-[17px] w-[17px]" style={{ color: '#5A5A5A' }} strokeWidth={1.6} />
          </span>

          <div className="flex flex-col">
            <span
              className="font-sans text-[11px] font-medium uppercase tracking-[0.16em]"
              style={{ color: '#5A5A5A' }}
            >
              {contact.locationLabel}
            </span>
            <div
              className="mt-1.5 space-y-1 font-sans text-[14px] leading-relaxed"
              style={{ color: '#1A1A1A' }}
            >
              {contact.locationLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
