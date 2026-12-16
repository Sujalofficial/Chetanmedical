import localFont from 'next/font/local';
import { Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import store from '@/data/store.json';
import copy from '@/data/copy.json';

const satoshi = localFont({
  src: [
    { path: './fonts/satoshi-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/satoshi-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/satoshi-700.woff2', weight: '700', style: 'normal' },
    { path: './fonts/satoshi-900.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-satoshi',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata = {
  title:
    'Chetan Medical Store, Aligarh | Pharmacy on Ramghat Road near Pt. Deen Dayal Hospital',
  description:
    'Chetan Medical Store on Ramghat Road near Pt. Deen Dayal Hospital, Rambag Colony, Aligarh (202001). View UP FSDA regulatory disclosure, drug licence placeholders, pharmacist details, and medicine stock status.',
  keywords: [
    'Chetan Medical Store Aligarh',
    'Medical store in Aligarh',
    'Pharmacy in Aligarh',
    'Medical store on Ramghat Road',
    'Medical store near Deen Dayal Hospital Aligarh',
    'Chemist Rambag Colony Aligarh',
  ],
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: 'Chetan Medical Store, Aligarh | Ramghat Road Pharmacy',
    description:
      'Informational and UP FSDA public disclosure portal for Chetan Medical Store, near Pt. Deen Dayal Hospital, Ramghat Road, Aligarh – 202001.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Chetan Medical Store',
  },
};

export default function RootLayout({ children }) {
  const pharmacySchema = {
    '@context': 'https://schema.org',
    '@type': 'Pharmacy',
    name: store.business.name,
    telephone: store.business.phone,
    hasMap: store.business.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ramghat Road, near Pt. Deen Dayal Hospital, Rambag Colony',
      addressLocality: store.business.city,
      addressRegion: store.business.state,
      postalCode: store.business.postalCode,
      addressCountry: store.business.country,
    },
    areaServed: [
      'Aligarh',
      'Ramghat Road, Aligarh',
      'Rambag Colony, Aligarh',
      'Quarsi, Aligarh',
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.en.faqs.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#0F5132] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pharmacySchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
