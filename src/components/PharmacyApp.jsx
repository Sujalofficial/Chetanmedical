'use client';

import { useEffect, useState } from 'react';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import HeaderNav from '@/components/HeaderNav';
import HeroSection from '@/components/HeroSection';
import IntroSection from '@/components/IntroSection';
import RegulatorySection from '@/components/RegulatorySection';
import StockDisclosureSection from '@/components/StockDisclosureSection';
import ContactDirectionsSection from '@/components/ContactDirectionsSection';
import FaqSection from '@/components/FaqSection';
import FooterQrSection from '@/components/FooterQrSection';

export default function PharmacyApp({ store, copyMap, stockData }) {
  const [lang, setLang] = useState('en');
  const copy = copyMap[lang] || copyMap.en;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0F5132] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {copy.skipToContent}
      </a>

      <HeaderNav
        lang={lang}
        onToggleLang={handleToggleLang}
        copy={copy}
        store={store}
      />

      <main id="main-content" className="flex-1">
        <HeroSection lang={lang} copy={copy} store={store} />
        <IntroSection lang={lang} copy={copy} />
        <RegulatorySection lang={lang} copy={copy} store={store} />
        <StockDisclosureSection
          lang={lang}
          copy={copy}
          stockData={stockData}
          isHospitalPharmacy={Boolean(store.regulatory?.isHospitalPharmacy)}
        />
        <ContactDirectionsSection lang={lang} copy={copy} store={store} />
        <FaqSection copy={copy} />
      </main>

      <FooterQrSection lang={lang} copy={copy} store={store} />
    </div>
  );
}
