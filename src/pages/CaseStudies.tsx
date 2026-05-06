import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";

const studies = [
  {
    client: "GlowCart Beauty",
    problem: "Stagnant e-commerce sales and rising ad costs.",
    solution: "Rebuilt Shopify store, launched SEO + Meta Ads funnel, optimized checkout.",
    results: ["4x revenue in 6 months", "62% lower CAC", "Avg. order value up 38%"],
  },
  {
    client: "TechVista SaaS",
    problem: "Beautiful product, but no inbound leads.",
    solution: "Full-funnel content + SEO + LinkedIn Ads strategy.",
    results: ["3x qualified demos in 90 days", "180% organic traffic growth", "Sales-qualified pipeline +PKR 25M"],
  },
  {
    client: "PropertyHub Real Estate",
    problem: "Buried on page 5 of Google for key search terms.",
    solution: "Technical SEO overhaul + city-specific landing pages + authority links.",
    results: ["Top 3 for 40+ keywords", "10x organic traffic", "120 inbound enquiries/month"],
  },
];

const CaseStudies = () => (
  <PageLayout title="Case Studies — Real Results | AM Enterprises" description="See how we've helped clients achieve 4x growth, 10x SEO traffic, and more." canonical="/case-studies">
    <section className="gradient-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center"><h1 className="text-4xl md:text-6xl mb-4">Case Studies</h1><p className="opacity-90">Problem → Solution → Results.</p></div>
    </section>
    <section className="py-16">
      <div className="container mx-auto max-w-4xl space-y-8">
        {studies.map((s) => (
          <Card key={s.client} className="p-8 shadow-card">
            <h2 className="text-2xl mb-6">{s.client}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div><div className="text-xs font-bold text-destructive uppercase mb-2">Problem</div><p className="text-sm">{s.problem}</p></div>
              <div><div className="text-xs font-bold text-accent uppercase mb-2">Solution</div><p className="text-sm">{s.solution}</p></div>
              <div><div className="text-xs font-bold text-primary uppercase mb-2">Results</div><ul className="text-sm space-y-1">{s.results.map((r) => <li key={r}>✓ {r}</li>)}</ul></div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default CaseStudies;
