import { useFaqs } from "@/lib/collections";
import { Seo } from "@/components/Seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Container,
  CtaBand,
  PageHero,
  SplitHead,
} from "@/components/sections/shared";

export default function FaqPage() {
  const faqs = useFaqs();
  return (
    <>
      <Seo
        title="FAQ-Ziegtech Automations"
        description="Answers to common questions about solar installations, pricing, timelines and documentation."
      />
      <PageHero
        photo="mounting"
        eyebrow="Help"
        title="FAQ"
        lead="Quick answers about our services, installations and switching to solar."
      />
      <section className="pt-16 md:pt-24">
        <Container>
          <SplitHead
            section="faqs"
            eyebrow="FAQs"
            lead="Frequently asked"
            muted="questions"
            note="Quick answers about our services, installations and switching to solar."
          />
          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="mt-10 ml-auto max-w-[820px]"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.id}
                value={`faq-${i}`}
                className="border-line"
              >
                <AccordionTrigger className="min-h-16 items-center text-base font-medium text-ink hover:no-underline">
                  {f.question}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-ink-2">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
