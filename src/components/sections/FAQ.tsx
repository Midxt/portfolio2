import { faqs } from '../../data/faqs';
import { AccordionItem } from '../ui/Accordion';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function FAQ() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Frequently asked questions."
      description="Quick answers about study, interests, collaboration, tutoring, and technologies."
      narrow
    >
      <Reveal>
        <div className="accordion">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} title={faq.question}>
              <p>{faq.answer}</p>
            </AccordionItem>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
