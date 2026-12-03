import { FaqAccordion } from '@/components/sections/resources/FaqAccordion';
import { ResourceLink } from '@/components/sections/resources/ResourceLink';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { WaveDivider } from '@/components/ui/WaveDivider';
import { siteContent } from '@/data/content';

export function Resources() {
  const { label, headlineLines, description, items, faqs } = siteContent.resources;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="resources"
      aria-label={headlineLines.join(' ')}
      className="relative scroll-mt-16 overflow-hidden bg-resources-surface py-16 text-primary md:py-24 lg:scroll-mt-20 lg:py-32"
      style={{
        backgroundImage: 'linear-gradient(135deg, #0B1416 0%, #101C1E 52%, #1A2A2A 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-resources-gold-glow"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 64% 76% at 96% 88%, rgba(184, 146, 58, 0.36) 0%, rgba(143, 111, 38, 0.16) 45%, rgba(11, 20, 22, 0) 76%)',
        }}
      />

      <WaveDivider
        animateDraw
        className="bottom-[-8%] left-[-6%] z-0 h-[42%] w-[78%] -scale-x-100 opacity-15 md:bottom-[-6%] md:left-[-2%] md:h-[62%] md:w-[52%] md:opacity-35 lg:opacity-65"
        svgClassName="h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-8 lg:px-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <div className="lg:col-span-5">
            <SectionLabel text={label} trigger="inView" />

            <RevealText
              lines={headlineLines}
              as="h2"
              trigger="inView"
              baseDelay={0.1}
              className="mt-5 font-serif text-display-resources font-normal tracking-tight text-primary [text-wrap:balance]"
              style={{
                fontSize: 'clamp(1.875rem, 4vw, 3.875rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.015em',
              }}
            />

            <Reveal trigger="inView" delay={0.28} yOffset={16}>
              <p className="mt-6 max-w-[42ch] font-sans text-[15px] leading-[1.7] text-muted sm:text-base">
                {description}
              </p>
            </Reveal>

            <ul className="mt-10 max-w-[460px]" aria-label="Helpful sourcing guides">
              {items.map((item, index) => (
                <ResourceLink
                  key={item.id}
                  item={item}
                  delay={0.36 + index * 0.1}
                  isLast={index === items.length - 1}
                  trigger="inView"
                />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
