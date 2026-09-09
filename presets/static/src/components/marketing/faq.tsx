import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Container } from '@/components/layout/container';
import { faqItems } from '@/content/faq';

export function Faq() {
  return (
    <section className="border-b">
      <Container className="py-16 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">
          Frequently asked
        </h2>

        <Accordion type="single" collapsible className="mt-8 max-w-3xl">
          {faqItems.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
