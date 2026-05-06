import { PageLayout } from "@/components/layout/PageLayout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How much do your services cost?", a: "Pricing depends on scope. Marketing starts at PKR 35,000/month; websites from PKR 150,000; apps from PKR 400,000." },
  { q: "How long does a typical project take?", a: "Websites 4–8 weeks, apps 10–16 weeks, marketing campaigns launch within 2 weeks." },
  { q: "Do you work with international clients?", a: "Yes. We serve clients across the Middle East, UK, US, and Australia in addition to Pakistan." },
  { q: "What industries do you specialize in?", a: "E-commerce, SaaS, real estate, healthcare, education, and professional services." },
  { q: "Do you offer ongoing support?", a: "Yes — monthly retainers for marketing, SEO, and website maintenance." },
  { q: "How do payments work?", a: "Project work is typically 50% upfront, 50% on delivery. Retainers are billed monthly." },
  { q: "Will I own the code and assets?", a: "Absolutely. Everything we deliver is 100% yours, including source code." },
  { q: "Do you sign NDAs?", a: "Yes, mutual NDAs are standard for any sensitive project." },
];

const FAQ = () => (
  <PageLayout title="FAQ — Frequently Asked Questions | AM Enterprises" description="Pricing, timelines, services and process — answers to the questions clients ask most." canonical="/faq">
    <section className="gradient-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center"><h1 className="text-4xl md:text-6xl mb-4">Frequently Asked Questions</h1></div>
    </section>
    <section className="py-16">
      <div className="container mx-auto max-w-3xl">
        <Accordion type="single" collapsible>
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  </PageLayout>
);

export default FAQ;
