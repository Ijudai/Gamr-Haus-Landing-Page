import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  title: 'GamrHaus - Gaming Community Platform',
  description: 'Join the next generation gaming community platform. Exclusively designed for gamers by gamers.',
  keywords: ['gaming', 'community', 'esports', 'multiplayer'],
  authors: [{ name: 'GamrHaus' }],
  creator: 'GamrHaus',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gamrhaus.com',
    title: 'GamrHaus - Gaming Community Platform',
    description: 'Join the next generation gaming community platform.',
    siteName: 'GamrHaus',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GamrHaus',
    description: 'Gaming Community Platform',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0a0e27',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
