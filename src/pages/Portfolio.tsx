import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const items = [
  { cat: "Web", title: "TechVista Corporate Website", desc: "Lead-gen optimized site for B2B SaaS." },
  { cat: "E-Commerce", title: "GlowCart Beauty Store", desc: "Shopify build with 4x sales in 6 months." },
  { cat: "Marketing", title: "NovaCorp Brand Campaign", desc: "Multi-channel campaign reaching 2M+ users." },
  { cat: "App", title: "FoodieGo Delivery App", desc: "React Native app with live tracking." },
  { cat: "SEO", title: "PropertyHub SEO Growth", desc: "10x organic traffic in 9 months." },
  { cat: "Branding", title: "Aurora Cafe Identity", desc: "Complete brand identity system." },
];
const cats = ["All", "Web", "E-Commerce", "Marketing", "App", "SEO", "Branding"];

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);
  return (
    <PageLayout title="Portfolio — Our Work | AM Enterprises" description="Explore websites, apps, and marketing campaigns we've built for ambitious clients." canonical="/portfolio">
      <section className="gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl mb-4">Our Portfolio</h1>
          <p className="opacity-90">Real work for real businesses.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {cats.map((c) => (
              <Button key={c} variant={active === c ? "hero" : "outline"} size="sm" onClick={() => setActive(c)}>{c}</Button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((i) => (
              <Card key={i.title} className="overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-smooth">
                <div className="h-48 gradient-primary" />
                <div className="p-6">
                  <div className="text-xs font-semibold text-accent uppercase mb-2">{i.cat}</div>
                  <h3 className="text-lg mb-2">{i.title}</h3>
                  <p className="text-sm text-muted-foreground">{i.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Portfolio;
