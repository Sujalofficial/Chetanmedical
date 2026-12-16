'use client';

import { useState } from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { AnimatedGradientText } from '@/components/ui/AnimatedGradientText';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function ContactDirectionsSection({ lang, copy, store }) {
  const [showMap, setShowMap] = useState(false);

  const address =
    lang === 'hi' ? store.business.hindiAddress : store.business.address;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-b border-border bg-background py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <p className="eyebrow-label text-primary">
            {copy.contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="font-display mt-2 text-3xl font-semibold text-foreground sm:text-[2.45rem] sm:leading-[1.14]"
          >
            <AnimatedGradientText>{copy.contact.title}</AnimatedGradientText>
          </h2>
        </RevealOnScroll>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <RevealOnScroll delay={60} className="lg:col-span-6">
            <SpotlightCard className="h-full">
              <CardContent className="space-y-5 p-6 sm:p-7">
                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-primary uppercase">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.contact.addressHeading}</span>
                  </h3>
                  <p className="mt-2 text-base font-medium leading-relaxed text-foreground">
                    {address}
                  </p>
                </div>

                <Separator />

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-primary uppercase">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.contact.phoneHeading}</span>
                  </h3>
                  <p className="mt-1.5">
                    <a
                      href={store.business.phoneHref}
                      className="font-mono-tabular inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-primary hover:underline"
                    >
                      <span>{store.business.phone}</span>
                    </a>
                  </p>
                </div>

                <Separator />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-primary uppercase">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.contact.hoursHeading}</span>
                    </h3>
                    {store.hours.isProvisional && (
                      <Badge variant="warning" className="text-[11px]">
                        {copy.regulatory.provisionalBadge}
                      </Badge>
                    )}
                  </div>
                  <dl className="mt-2.5 divide-y divide-[#EDF3EF] text-sm">
                    {store.hours.schedule.map((row) => (
                      <div
                        key={row.dayEn}
                        className="flex items-center justify-between py-2.5"
                      >
                        <dt className="font-medium text-[#2F3E35]">
                          {lang === 'hi' ? row.dayHi : row.dayEn}
                        </dt>
                        <dd className="font-medium text-[#92400E]">
                          {lang === 'hi' ? row.hoursHi : row.hoursEn}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <Separator />

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-primary uppercase">
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.contact.directionsHeading}</span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {copy.contact.directionsText}
                  </p>
                </div>
              </CardContent>
            </SpotlightCard>
          </RevealOnScroll>

          <RevealOnScroll delay={150} className="lg:col-span-6">
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col justify-between">
                <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
                  <CardTitle className="text-lg sm:text-xl">
                    Google Maps — Aligarh (Ramghat Road)
                  </CardTitle>
                  <a
                    href={store.business.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: 'default', size: 'sm' })}
                  >
                    <span>{copy.contact.openMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between">
                  <div className="overflow-hidden rounded-xl border border-border bg-secondary">
                    {showMap ? (
                      <iframe
                        title="Chetan Medical Store location on Google Maps"
                        src={store.business.mapsEmbedUrl}
                        width="600"
                        height="320"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-72 w-full border-0 sm:h-80"
                      />
                    ) : (
                      <div className="flex h-72 flex-col items-center justify-center px-6 text-center sm:h-80">
                        <div className="animate-float-slow flex h-12 w-12 items-center justify-center rounded-full bg-card text-primary shadow-xs">
                          <MapPin className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <p className="mt-3 max-w-sm text-sm font-semibold text-foreground">
                          {address}
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setShowMap(true)}
                          className="mt-4 min-h-[42px]"
                        >
                          {copy.contact.loadMap}
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>{copy.contact.mapConsentNote}</span>
                    {showMap && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowMap(false)}
                        className="h-auto px-2 py-1 text-primary"
                      >
                        {copy.contact.hideMap}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </div>
            </SpotlightCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
