import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import '../globals.css';

const playfair = Playfair_Display({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Mer Bak Restaurant | Armenian & Georgian Cuisine in Warsaw',
    template: '%s | Mer Bak Restaurant',
  },
  description: 'Experience authentic Armenian and Georgian cuisine at Mer Bak Restaurant in Warsaw. Traditional recipes, warm hospitality, and unforgettable dining.',
  keywords: ['armenian restaurant', 'georgian restaurant', 'warsaw', 'khachapuri', 'khinkali', 'khorovats', 'ormiańska kuchnia', 'gruzińska kuchnia'],
  authors: [{ name: 'Mer Bak Restaurant' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://merbak.pl',
    siteName: 'Mer Bak Restaurant',
    title: 'Mer Bak Restaurant | Armenian & Georgian Cuisine in Warsaw',
    description: 'Experience authentic Armenian and Georgian cuisine at Mer Bak Restaurant in Warsaw.',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-mer-bak-dvqniX6jSMI48EGMKGZ1iRVY1GeXx8.png',
        width: 1200,
        height: 630,
        alt: 'Mer Bak Restaurant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mer Bak Restaurant | Armenian & Georgian Cuisine in Warsaw',
    description: 'Experience authentic Armenian and Georgian cuisine at Mer Bak Restaurant in Warsaw.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-brand-black`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Mer Bak Restaurant",
              "image": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-mer-bak-dvqniX6jSMI48EGMKGZ1iRVY1GeXx8.png",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Odkryta 15",
                "addressLocality": "Warsaw",
                "postalCode": "03-140",
                "addressCountry": "PL"
              },
              "telephone": "+48511448104",
              "email": "merbakrestaurant@gmail.com",
              "url": "https://merbak.pl",
              "servesCuisine": ["Armenian", "Georgian"],
              "priceRange": "$$",
              "openingHours": "Mo-Su 12:00-22:00",
              "sameAs": [
                "https://www.instagram.com/merbakrestaurant/",
                "https://www.facebook.com/merbakrestaurant"
              ]
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-brand-black">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
