import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AD Property Developers | Luxury Architectural Landmarks',
  description: 'Experience premium luxury residences crafted by AD Property Developers. Discover sustainable design, elite amenities, and architectural mastery through our immersive 3D experience.',
  keywords: 'AD Properties, luxury real estate, premium apartments, villas, modern architecture, Zaha Hadid, Foster Partners, real estate investment',
  openGraph: {
    title: 'AD Property Developers | Luxury Architectural Landmarks',
    description: 'Experience premium luxury residences crafted by AD Property Developers. Discover sustainable design, elite amenities, and architectural mastery.',
    url: 'https://ad-properties.vercel.app',
    siteName: 'AD Property Developers',
    images: [
      {
        url: 'https://ad-properties.vercel.app/Building/ezgif-frame-300.jpg',
        width: 1200,
        height: 630,
        alt: 'AD Property Developers - Completed Luxury Villa',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AD Property Developers | Luxury Architectural Landmarks',
    description: 'Experience premium luxury residences crafted by AD Property Developers.',
    images: ['https://ad-properties.vercel.app/Building/ezgif-frame-300.jpg'],
  },
  metadataBase: new URL('https://ad-properties.vercel.app'),
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // JSON-LD structured data markup for Google Search Rich Snippets
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'RealEstateAgent',
        '@id': 'https://ad-properties.vercel.app/#agent',
        'name': 'AD Property Developers',
        'image': 'https://ad-properties.vercel.app/Building/ezgif-frame-300.jpg',
        'url': 'https://ad-properties.vercel.app',
        'telephone': '+1-800-555-0199',
        'priceRange': '$$$$',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': '100 Skyline Boulevard',
          'addressLocality': 'Metropolis',
          'addressRegion': 'NY',
          'postalCode': '10001',
          'addressCountry': 'US'
        }
      },
      {
        '@type': 'Residence',
        '@id': 'https://ad-properties.vercel.app/#residence-pinnacle',
        'name': 'The Golden Hour Villa Centerpiece',
        'description': 'A premium luxury villa featuring 3D glass contours, sustainable engineering, and mastercrafted luxury interiors.',
        'image': 'https://ad-properties.vercel.app/Building/ezgif-frame-300.jpg',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': '100 Skyline Boulevard, Plot 12',
          'addressLocality': 'Metropolis',
          'addressRegion': 'NY',
          'postalCode': '10001',
          'addressCountry': 'US'
        }
      }
    ]
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
