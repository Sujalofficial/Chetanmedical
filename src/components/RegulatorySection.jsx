import Image from 'next/image';
import { FileCheck2, UserCheck } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { AnimatedGradientText } from '@/components/ui/AnimatedGradientText';
import { Badge } from '@/components/ui/badge';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function RegulatorySection({ lang, copy, store }) {
  const hospitalNote =
    lang === 'hi'
      ? store.regulatory.hospitalClassificationNoteHi
      : store.regulatory.hospitalClassificationNoteEn;

  const licenceRows = [
    {
      label: copy.regulatory.labels.tradeName,
      value:
        lang === 'hi'
          ? `${store.business.hindiName} (${store.business.name})`
          : store.business.name,
      pending: false,
      mono: false,
    },
    {
      label: copy.regulatory.labels.licenceHolder,
      value: store.regulatory.licenceHolder,
      pending: true,
      mono: false,
    },
    {
      label: copy.regulatory.labels.form20,
      value: store.regulatory.form20Number,
      pending: true,
      mono: true,
    },
    {
      label: copy.regulatory.labels.form21,
      value: store.regulatory.form21Number,
      pending: true,
      mono: true,
    },
    {
      label: copy.regulatory.labels.validity,
      value: store.regulatory.validity,
      pending: true,
      mono: false,
    },
    {
      label: copy.regulatory.labels.premises,
      value: store.regulatory.licensedPremises,
      pending: true,
      mono: false,
    },
    {
      label: copy.regulatory.labels.hospitalStatus,
      value: hospitalNote,
      pending: true,
      mono: false,
    },
  ];

  const pharmacistRows = [
    {
      label: copy.regulatory.pharmacistLabels.name,
      value: store.pharmacist.name,
      mono: false,
    },
    {
      label: copy.regulatory.pharmacistLabels.regNo,
      value: store.pharmacist.registrationNumber,
      mono: true,
    },
    {
      label: copy.regulatory.pharmacistLabels.qualification,
      value: store.pharmacist.qualification,
      mono: false,
    },
    {
      label: copy.regulatory.pharmacistLabels.dutyHours,
      value: store.pharmacist.dutyHours,
      mono: false,
    },
  ];

  return (
    <section
      aria-label={copy.regulatory.eyebrow}
      className="border-b border-border bg-background py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <p className="eyebrow-label text-primary">
            {copy.regulatory.eyebrow}
          </p>
        </RevealOnScroll>

        <div className="mt-4 grid gap-6 lg:grid-cols-12">
          {/* Section 3: Drug Licence & Regulatory Information */}
          <RevealOnScroll delay={60} className="lg:col-span-7">
            <SpotlightCard className="h-full">
              <article
                id="licence"
                aria-labelledby="licence-heading"
                className="h-full scroll-mt-24"
              >
                <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                      <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CardTitle id="licence-heading">
                      <AnimatedGradientText>
                        {copy.regulatory.licenceSectionTitle}
                      </AnimatedGradientText>
                    </CardTitle>
                  </div>
                  {store.regulatory.isProvisional && (
                    <Badge variant="warning">
                      {copy.regulatory.provisionalBadge}
                    </Badge>
                  )}
                </CardHeader>

                <div className="px-6">
                  <Separator />
                </div>

                <CardContent className="pt-4">
                  <dl className="divide-y divide-[#EDF3EF]">
                    {licenceRows.map((row) => (
                      <div
                        key={row.label}
                        className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-sm font-medium text-muted-foreground sm:col-span-5">
                          {row.label}
                        </dt>
                        <dd
                          className={`text-sm sm:col-span-7 ${
                            row.mono ? 'font-mono-tabular ' : ''
                          }${
                            row.pending
                              ? 'font-medium text-[#92400E]'
                              : 'font-semibold text-foreground'
                          }`}
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </article>
            </SpotlightCard>
          </RevealOnScroll>

          {/* Section 4: Registered Pharmacist Details */}
          <RevealOnScroll delay={150} className="lg:col-span-5">
            <SpotlightCard className="h-full">
              <article
                id="pharmacist"
                aria-labelledby="pharmacist-heading"
                className="h-full scroll-mt-24"
              >
                <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                      <UserCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CardTitle id="pharmacist-heading">
                      <AnimatedGradientText>
                        {copy.regulatory.pharmacistSectionTitle}
                      </AnimatedGradientText>
                    </CardTitle>
                  </div>
                  {store.pharmacist.isProvisional && (
                    <Badge variant="warning">
                      {copy.regulatory.provisionalBadge}
                    </Badge>
                  )}
                </CardHeader>

                <div className="px-6">
                  <Separator />
                </div>

                <CardContent className="pt-5">
                  <div className="flex flex-col items-start gap-5 sm:flex-row">
                    <Image
                      src={store.pharmacist.photo}
                      alt="Registered pharmacist portrait placeholder"
                      width={140}
                      height={154}
                      className="w-32 shrink-0 rounded-xl border border-border bg-secondary object-cover sm:w-36"
                    />
                    <dl className="w-full space-y-3">
                      {pharmacistRows.map((row) => (
                        <div
                          key={row.label}
                          className="border-b border-[#EDF3EF] pb-2.5 last:border-b-0 last:pb-0"
                        >
                          <dt className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                            {row.label}
                          </dt>
                          <dd
                            className={`mt-0.5 text-sm font-medium text-[#92400E] ${
                              row.mono ? 'font-mono-tabular' : ''
                            }`}
                          >
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </CardContent>
              </article>
            </SpotlightCard>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={120}>
          <p className="mt-5 rounded-xl border border-border bg-card px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            {copy.regulatory.verificationDisclaimer}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
