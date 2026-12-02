import './global.css';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Navbar } from './components/nav';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SandpackCSS } from './blog/[slug]/sandpack';
import { JsonLd } from './components/json-ld';
import { BASE_URL, person } from './profile';
import { graph, mirioNode, personNode, websiteNode } from './structured-data';

const name = person.name;
const title = `${person.name}, ${person.headline}`;
const description = person.metaDescription;
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: title,
    template: '%s | ' + name,
  },
  description,
  openGraph: {
    title,
    description,
    url: BASE_URL,
    siteName: name,
    locale: 'en_US',
    type: 'website',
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
  twitter: {
    title: name,
    card: 'summary_large_image',
  },
  verification: {},
};

const cx = (...classes) => classes.filter(Boolean).join(' ');

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(
        'text-black bg-white dark:text-white dark:bg-[#111010]',
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <head>
        <SandpackCSS />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${name}'s blog`}
          href="/feed.xml"
        />
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        <JsonLd data={graph(websiteNode, personNode, mirioNode)} />
      </head>
      <body className="antialiased max-w-2xl mb-40 flex flex-col md:flex-row mx-4 mt-8 lg:mx-auto">
        <main className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0">
          <Navbar />
          {children}
          <footer className="mt-16 text-sm text-neutral-500 dark:text-neutral-400">
            <a href="/feed.xml">RSS</a>
            {' · '}
            <a href="/llms.txt">llms.txt</a>
            {' · '}
            <a href="/sitemap.xml">Sitemap</a>
          </footer>
          <Analytics />
          <SpeedInsights />
        </main>
      </body>
    </html>
  );
}
