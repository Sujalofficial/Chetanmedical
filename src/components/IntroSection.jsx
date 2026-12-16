import { Pill, ShieldCheck, Store } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { AnimatedGradientText } from '@/components/ui/AnimatedGradientText';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PharmacyMotionShowcase from '@/components/PharmacyMotionShowcase';

export default function IntroSection({ lang, copy }) {
  const icons = [
    <ShieldCheck key="shield" className="h-5 w-5" aria-hidden="true" />,
    <Pill key="capsule" className="h-5 w-5" aria-hidden="true" />,
    <Store key="store" className="h-5 w-5" aria-hidden="true" />,
  ];

  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="border-b border-border bg-card py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <p className="eyebrow-label text-[#0D9488]">
              {copy.intro.eyebrow}
            </p>
            <h2
              id="intro-heading"
              className="font-display mt-2.5 text-3xl font-semibold text-foreground sm:text-[2.45rem] sm:leading-[1.14]"
            >
              <AnimatedGradientText>{copy.intro.title}</AnimatedGradientText>
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted-foreground">
              {copy.intro.body}
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {copy.intro.pillars.map((pillar, index) => (
            <RevealOnScroll key={pillar.title} delay={index * 90}>
              <SpotlightCard className="h-full bg-[#F7FAF8]">
                <CardHeader className="pb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F5132] to-[#0D9488] text-white shadow-xs">
                    {icons[index]}
                  </div>
                  <CardTitle className="mt-3 text-lg">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </CardContent>
              </SpotlightCard>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={140} className="mt-10">
          <PharmacyMotionShowcase lang={lang} />
        </RevealOnScroll>
      </div>
    </section>
  );
}
