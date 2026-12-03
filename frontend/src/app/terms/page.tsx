import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use — COVENANT',
  description: 'Terms of use for COVENANT website and international trade enquiries.',
};

export default function TermsPage() {
  return (
    <main
      className="min-h-screen px-5 pb-24 pt-28 md:px-8 lg:pt-32"
      style={{
        background: 'linear-gradient(135deg, #FFFBEA 0%, #FBF0C9 52%, #E9C96E 100%)',
        color: '#2B2B2B',
      }}
    >
      <div className="mx-auto max-w-2xl">
        <p
          className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]"
          style={{ color: '#1F4E86' }}
        >
          LEGAL
        </p>

        <h1
          className="mt-4 font-serif text-4xl font-normal tracking-tight sm:text-5xl"
          style={{ color: '#1A1A1A' }}
        >
          Terms of Use
        </h1>

        {/* TODO: client to provide legal text */}
        <p className="mt-6 font-sans text-base leading-relaxed" style={{ color: '#2B2B2B' }}>
          Our full Terms of Use are currently being finalized and will be published here soon.
        </p>

        <p className="mt-4 font-sans text-base leading-relaxed" style={{ color: '#4A4A4A' }}>
          All product descriptions and general trade information provided on this site are for
          initial enquiry purposes and remain subject to formal commercial confirmation.
        </p>

        <div className="mt-10">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium underline underline-offset-4"
            style={{ color: '#1F4E86' }}
          >
            Back to Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
