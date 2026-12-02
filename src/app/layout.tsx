import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import SiteShell from '@/components/SiteShell';
import { getAnalyticsSettings, getComplianceSettings } from '@/lib/cms-store';

export const metadata: Metadata = {
  metadataBase: new URL('https://usayield.com'),
  title: {
    default: "USAYield | Compare Today's Best US High-Yield Savings & CD Rates",
    template: '%s | USAYield',
  },
  description:
    'Compare top FDIC-insured High-Yield Savings Accounts and CD rates across the United States. Calculate compound interest, discover state-by-state rates, and maximize your safe cash yield.',
  keywords: [
    'high yield savings account',
    'best cd rates',
    'fdic insured bank rates',
    'apy calculator',
    'compound interest calculator',
    'compare bank rates',
    'top savings accounts 2026',
    'state bank rates',
  ],
  authors: [{ name: 'USAYield Editorial Board', url: 'https://usayield.com/about' }],
  creator: 'USAYield.com',
  publisher: 'USAYield',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://usayield.com',
    siteName: 'USAYield',
    title: "USAYield | Today's Best High-Yield Savings & CD Rates",
    description:
      'Compare top FDIC-insured savings accounts and CDs paying over 4.85% APY. Daily rate tracking across all 50 US states.',
  },
  twitter: {
    card: 'summary_large_image',
    title: "USAYield | Today's Best High-Yield Savings & CD Rates",
    description:
      'Compare top FDIC-insured savings accounts and CDs paying over 4.85% APY. Maximize your cash yield.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [{ url: '/icon.png', type: 'image/png' }],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let adsenseId = '';
  let gaId = '';
  let footerDisclaimer: string | undefined;

  try {
    const [analytics, compliance] = await Promise.all([
      getAnalyticsSettings(),
      getComplianceSettings(),
    ]);
    if (/^(ca-)?pub-[0-9]+$/i.test(analytics.adsensePublisherId.trim())) {
      const raw = analytics.adsensePublisherId.trim();
      adsenseId = raw.startsWith('ca-') ? raw : `ca-${raw}`;
    }
    if (/^G-[A-Z0-9]+$/i.test(analytics.gaMeasurementId.trim())) {
      gaId = analytics.gaMeasurementId.trim();
    }
    footerDisclaimer = compliance.footerLegalDisclaimer;
  } catch {
    // Graceful fallback if settings store is unavailable during static build
  }

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-white text-navy-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="usayield-ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <SiteShell footerDisclaimer={footerDisclaimer}>{children}</SiteShell>
      </body>
    </html>
  );
}
