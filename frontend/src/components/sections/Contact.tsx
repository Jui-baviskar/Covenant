import Image from 'next/image';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { ContactDetails, ContactHeader } from '@/components/sections/contact/ContactInfo';
import { siteContent } from '@/data/content';

export function Contact() {
  const { contact } = siteContent;

  return (
    <section
      id="contact"
      aria-label={contact.headlineLines.join(' ')}
      style={{
        background: 'linear-gradient(135deg, #FFFBEA 0%, #FBF0C9 52%, #E9C96E 100%)',
        color: '#2B2B2B',
      }}
      className="relative scroll-mt-[58px] overflow-hidden py-14 md:scroll-mt-16 md:py-24 lg:scroll-mt-20 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px w-full"
        style={{ backgroundColor: 'rgba(184, 146, 58, 0.45)' }}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={contact.bgSrc}
          alt=""
          fill
          quality={80}
          sizes="100vw"
          className="object-cover object-right-bottom"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0">
          <ContactHeader />
          <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:pt-8">
            <ContactForm />
          </div>
          <ContactDetails />
        </div>
      </div>
    </section>
  );
}
