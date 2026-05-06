import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How long until I see results?", a: "Most clients see measurable lift in 30–60 days for ads, and 3–6 months for SEO. We share weekly progress so you always know what's working." },
  { q: "Do you work with small businesses?", a: "Absolutely. We have flexible packages starting at PKR 45,000/mo — designed for startups and SMEs in Pakistan." },
  { q: "Will I own my website and content?", a: "Yes — 100%. Every asset, account and codebase belongs to you. No lock-ins, ever." },
  { q: "Can you handle international clients?", a: "Yes. We've delivered projects across UAE, UK, USA and Saudi Arabia, working in your timezone." },
  { q: "What makes AM Enterprises different?", a: "We combine senior-level strategy with affordable Pakistani pricing, AI-powered execution, and full transparency through real-time dashboards." },
];

export const FAQAccordion = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <Accordion type="single" collapsible className="space-y-3">
      {faqs.map((f, i) => (
        <AccordionItem key={i} value={`i${i}`} className="border-2 border-border rounded-xl px-5 bg-white">
          <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
          <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </motion.div>
);
