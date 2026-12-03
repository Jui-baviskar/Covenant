import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { MobileEnquiryBar } from '@/components/layout/MobileEnquiryBar';
import { Navbar } from '@/components/layout/Navbar';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'COVENANT | Trade Beyond Borders — Global Trading Company',
  description:
    'COVENANT connects global markets, delivers verified quality, and builds lasting international trading partnerships built on clarity and trust.',
  openGraph: {
    title: 'COVENANT | Trade Beyond Borders',
    description:
      'Connecting markets, delivering quality, and building lasting global partnerships.',
    type: 'website',
    siteName: 'COVENANT',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-ink-900 font-sans text-primary antialiased">
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
          <MobileEnquiryBar />
        </SmoothScroll>
      </body>
    </html>
  );
}
