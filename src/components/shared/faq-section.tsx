import type { Faq } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/** Reusable FAQ accordion. Pair with faqSchema() for FAQ rich results. */
export function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion type="single" collapsible className="mx-auto max-w-3xl">
      {faqs.map((faq, i) => (
        <AccordionItem key={i} value={`faq-${i}`}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
