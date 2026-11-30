import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { barlowSC, publicSans, splineMono } from '@/lib/fonts';
import Analytics from '@/components/Analytics';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { siteGraph } from '@/lib/schema';
import { ENV, SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}: commercial roofing systems, costs, and lifecycle tools`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  ...(ENV.gscVerification ? { verification: { google: ENV.gscVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: '#f6f8f8',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlowSC.variable} ${publicSans.variable} ${splineMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-spec focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd data={siteGraph()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
        {ENV.ahrefsKey && (
          <Script
            src="https://analytics.ahrefs.com/analytics.js"
            data-key={ENV.ahrefsKey}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
