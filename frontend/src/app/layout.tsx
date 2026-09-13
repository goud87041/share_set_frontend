import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Set Share — Peer-to-Peer Travel & Space Sharing',
    template: '%s | Set Share',
  },
  description:
    'Smart peer-to-peer ride & space sharing platform connecting verified drivers and travelers with real-time GPS tracking, DPDP privacy consent, and instant UPI escrow payments.',
  keywords: [
    'ridesharing',
    'carpool India',
    'peer-to-peer travel',
    'space sharing',
    'intercity cab sharing',
    'UPI escrow rides',
    'verified travel community',
  ],
  authors: [{ name: 'Set Share Team' }],
  creator: 'Set Share Platform',
  publisher: 'Set Share Platform',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://setshare.in'),
  openGraph: {
    title: 'Set Share — Smart Peer-to-Peer Travel & Space Sharing',
    description:
      'Connect with verified community drivers, share fuel costs, track trips with live GPS, and pay securely via UPI escrow.',
    url: 'https://setshare.in',
    siteName: 'Set Share',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Set Share — Peer-to-Peer Travel Platform',
    description:
      'Share trips, split travel contributions, negotiate meetup spots, and ride with confidence.',
    creator: '@setshare_in',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0A0E1A',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
