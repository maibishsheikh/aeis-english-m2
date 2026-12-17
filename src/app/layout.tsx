import type { Metadata, Viewport } from 'next';
// Self-hosted Plus Jakarta Sans (via @fontsource) — no external/runtime font request,
// and no network needed at build time.
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import MotionProvider from '@/components/ui/MotionProvider';
import { siteConfig } from '@/config/site';
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'AEIS',
    'AEIS preparation',
    'Admissions Exercise for International Students',
    'Singapore school admission',
    'AEIS English',
    'AEIS Mathematics',
    'Intellia360',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: '/',
    locale: 'en_SG',
    images: [
      {
        url: '/images/hero-graduate.jpg',
        width: 2000,
        height: 1333,
        alt: 'Smiling graduate in cap and gown holding a rolled diploma',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/images/hero-graduate.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#1a0947',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-deep focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
