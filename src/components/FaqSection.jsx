import RevealOnScroll from '@/components/RevealOnScroll';
import { AnimatedGradientText } from '@/components/ui/AnimatedGradientText';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';

export default function FaqSection({ copy }) {
  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="scroll-mt-24 border-b border-border bg-card py-14 sm:py-18"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <p className="eyebrow-label text-primary">{copy.faqs.eyebrow}</p>
          <h2
            id="faqs-heading"
            className="font-display mt-2 text-3xl font-semibold text-foreground sm:text-[2.45rem] sm:leading-[1.14]"
          >
            <AnimatedGradientText>{copy.faqs.title}</AnimatedGradientText>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <Card className="mt-7 bg-background px-5 sm:px-7">
            <Accordion type="single" collapsible defaultValue="faq-0">
              {copy.faqs.items.map((faq, index) => (
                <AccordionItem key={faq.q} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </RevealOnScroll>
      </div>
    </section>
  );
}
