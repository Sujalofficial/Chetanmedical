import Image from 'next/image';
import {
  AlertCircle,
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  AnimatedSyringeGraphic,
  ClinicalPulseLine,
  DualToneCapsuleSvg,
  HeroMedicalBackdrop,
  ScoredTabletSvg,
} from '@/components/MedicalMotionGraphics';
import {
  AnimatedGradientText,
  ShimmerBadge,
} from '@/components/ui/AnimatedGradientText';
import RollingText from '@/components/ui/RollingText';
import MarqueeStrip from '@/components/ui/MarqueeStrip';
import { buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function HeroSection({ lang, copy, store }) {
  const address =
    lang === 'hi' ? store.business.hindiAddress : store.business.address;
  const hoursSummary =
    lang === 'hi' ? store.hours.summaryHi : store.hours.summaryEn;
  const provisionalNote =
    lang === 'hi'
      ? store.business.provisionalNoteHi
      : store.business.provisionalNoteEn;

  const rollingHighlights =
    lang === 'hi'
      ? [
          'पंजीकृत खुदरा औषधि केंद्र',
          'यूपी एफएसडीए पारदर्शी सूचना पोर्टल',
          'पं. दीन दयाल अस्पताल के पास, रामघाट रोड',
        ]
      : [
          'Licensed Retail Pharmacy — Aligarh',
          'UP FSDA Public Transparency Portal',
          'Near Pt. Deen Dayal Hospital, Ramghat Road',
        ];

  const marqueeItems =
    lang === 'hi'
      ? [
          { label: 'प्रिस्क्रिप्शन दवाएं (काउंटर वितरण)' },
          { label: 'इंजेक्शन व कोल्ड-चेन उत्पाद' },
          { label: 'टैबलेट व कैप्सूल स्टॉक सूची' },
          { label: 'आयुर्वेदिक व ओटीसी उत्पाद' },
          { label: 'सर्जिकल व प्राथमिक चिकित्सा' },
          { label: 'यूपी एफएसडीए पारदर्शिता संरचना' },
        ]
      : [
          { label: 'Prescription Dispensing (Counter Only)' },
          { label: 'Injections & Cold-Chain Supplies' },
          { label: 'Tablets, Capsules & Syrups' },
          { label: 'Ayurvedic & OTC Wellness' },
          { label: 'Surgical & First-Aid Essentials' },
          { label: 'UP FSDA Disclosure Ready' },
        ];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border bg-gradient-to-b from-[#F5F9F6] via-[#F2F8F4] to-[#EAF3ED]"
    >
      <HeroMedicalBackdrop />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
        {/* Editorial Left Column */}
        <div className="animate-hero-in lg:col-span-6">
          <ShimmerBadge>{copy.hero.badge}</ShimmerBadge>

          <h1
            id="hero-heading"
            className="font-display mt-5 text-4xl font-bold text-foreground sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]"
          >
            {lang === 'en' ? (
              <>
                Chetan{' '}
                <AnimatedGradientText>
                  Medical Store
                </AnimatedGradientText>
              </>
            ) : (
              <AnimatedGradientText>{copy.hero.title}</AnimatedGradientText>
            )}
          </h1>

          <p className="mt-3.5 min-h-[1.75rem] text-base font-semibold sm:text-lg">
            <RollingText words={rollingHighlights} />
          </p>

          <p className="mt-1.5 text-sm font-semibold tracking-wide text-primary">
            {copy.hero.subtitle}
          </p>

          <p className="mt-4 max-w-xl text-base leading-[1.7] text-muted-foreground">
            {copy.hero.summary}
          </p>

          {/* Bespoke Medical Animation Strip */}
          <Card className="animate-hero-delay-1 mt-6 flex flex-wrap items-center gap-4 border-[#C6D8CE] bg-card/90 px-4 py-3 backdrop-blur-xs">
            <div className="flex items-center gap-2.5">
              <AnimatedSyringeGraphic className="h-12 w-10 shrink-0" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-foreground">
                  {lang === 'hi' ? 'इंजेक्शन व कोल्ड-चेन' : 'Injections & Cold-Chain'}
                </p>
                <p className="text-muted-foreground">
                  {lang === 'hi' ? 'काउंटर सत्यापित' : 'Counter Verified Supply'}
                </p>
              </div>
            </div>

            <div className="hidden h-8 w-px bg-border sm:block" />

            <div className="flex items-center gap-2.5">
              <div className="animate-float-slow flex items-center -space-x-2">
                <DualToneCapsuleSvg className="h-8 w-14" />
                <ScoredTabletSvg className="h-7 w-7" />
              </div>
              <div className="text-xs leading-tight">
                <p className="font-bold text-foreground">
                  {lang === 'hi' ? 'टैबलेट व कैप्सूल सूची' : 'Tablets, Capsules & OTC'}
                </p>
                <p className="text-muted-foreground">
                  {lang === 'hi' ? 'साप्ताहिक पारदर्शिता' : 'Weekly Stock Disclosure'}
                </p>
              </div>
            </div>

            <div className="hidden w-24 sm:ml-auto xl:block">
              <ClinicalPulseLine className="h-7 w-full" />
            </div>
          </Card>

          <div className="animate-hero-delay-2 mt-6 flex flex-wrap gap-3">
            <a
              href="#stock"
              className={buttonVariants({ variant: 'gradient', size: 'lg' })}
            >
              <span>{copy.hero.ctaStock}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#licence"
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{copy.hero.ctaRegulatory}</span>
            </a>
            <a
              href={store.business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'subtle', size: 'lg' })}
            >
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{copy.hero.ctaDirections}</span>
            </a>
          </div>

          <div className="mt-5">
            <Badge
              variant="warning"
              className="rounded-xl px-3.5 py-2 font-medium whitespace-normal"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{provisionalNote}</span>
            </Badge>
          </div>
        </div>

        {/* Clean Unobstructed Storefront Card + Sleek Dark-Emerald Dock */}
        <div className="animate-hero-delay-1 lg:col-span-6">
          <div className="relative mx-auto max-w-md lg:max-w-[460px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-[#0F5132]/25 via-[#0D9488]/15 to-[#34D399]/10 blur-2xl"
            />

            <Card className="relative overflow-hidden rounded-[1.75rem] border-white/80 bg-card/85 p-2.5 shadow-[0_24px_64px_-16px_rgba(11,61,38,0.28)] backdrop-blur-md">
              {/* Unobstructed 3:4 Storefront Photograph */}
              <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[1.25rem] bg-[#0B2E1E] ring-1 ring-primary/15">
                <Image
                  src={store.business.storefrontPhoto}
                  alt={
                    store.business.storefrontPhotoIsPlaceholder
                      ? `${store.business.name} storefront placeholder on Ramghat Road, Aligarh`
                      : `${store.business.name} storefront on Ramghat Road, Aligarh`
                  }
                  width={864}
                  height={1152}
                  priority
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Top Glass Location Pills Only — Keeps Storefront 100% Clear */}
                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#092C1B]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#34D399]"
                    />
                    <span>
                      {lang === 'hi' ? 'रामघाट रोड • अलीगढ़' : 'Ramghat Road • Aligarh'}
                    </span>
                  </span>

                  <span className="font-mono-tabular rounded-full border border-white/25 bg-[#092C1B]/75 px-3 py-1 text-[11px] font-semibold text-[#A7F3D0] backdrop-blur-md">
                    PIN 202001
                  </span>
                </div>
              </div>

              {/* Dedicated Dark-Emerald Glass Summary Dock Below Photo */}
              <div className="mt-2.5 rounded-2xl bg-gradient-to-br from-[#0B3B24] via-[#0F4D30] to-[#0B3B24] p-4 text-white shadow-inner sm:p-4.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.16em] text-[#6EE7B7] uppercase">
                      {copy.hero.quickFactsTitle}
                    </p>
                    <h2 className="font-display mt-0.5 text-lg font-semibold text-white">
                      {lang === 'hi' ? store.business.hindiName : store.business.name}
                    </h2>
                  </div>

                  <a
                    href={store.business.phoneHref}
                    className={cn(
                      'font-mono-tabular inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20'
                    )}
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{store.business.phone}</span>
                  </a>
                </div>

                <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-[#D7EAE0]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6EE7B7]" aria-hidden="true" />
                  <span>{address}</span>
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#FDE68A]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{hoursSummary}</span>
                  </span>
                  <span className="text-[#A7D7BE]">
                    {lang === 'hi' ? 'केवल काउंटर वितरण' : 'In-Store Counter Only'}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <MarqueeStrip items={marqueeItems} />
    </section>
  );
}
