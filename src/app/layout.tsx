import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../index.css';

const title = 'Happy Birthday, My Beautiful Wifey ❤️';

export const metadata: Metadata = {
  title,
  description: 'A personal, interactive birthday surprise made with love.',
  openGraph: {
    title,
    description:
      'Light your candles, unwrap your parcel, water your bouquet, and discover our favourite moments.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-rose-200 selection:text-rose-950">
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
