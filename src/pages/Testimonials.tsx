import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const data = [
  { name: "Ali Hassan", role: "CEO, TechVista", quote: "AM Enterprises rebuilt our funnel and tripled our qualified leads in 90 days." },
  { name: "Sarah Khan", role: "Founder, GlowCart", quote: "Our e-commerce sales jumped 4x. Best decision we made." },
  { name: "Bilal Ahmed", role: "Director, NovaCorp", quote: "Beautiful website, fast delivery, and excellent ongoing support." },
  { name: "Fatima Sheikh", role: "Marketing Lead, PropertyHub", quote: "Their SEO team is in a class of its own. Top 3 rankings on competitive keywords." },
  { name: "Hamza Iqbal", role: "Co-founder, FoodieGo", quote: "From idea to App Store in 12 weeks. Couldn't have asked for a better partner." },
  { name: "Zainab Malik", role: "Owner, Aurora Cafe", quote: "Our brand identity finally feels premium. Customers notice immediately." },
];

const Testimonials = () => (
  <PageLayout title="Testimonials — Client Reviews | AM Enterprises" description="Real reviews from clients across Pakistan who grew with AM Enterprises." canonical="/testimonials">
    <section className="gradient-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center"><h1 className="text-4xl md:text-6xl mb-4">Client Testimonials</h1></div>
    </section>
    <section className="py-16">
      <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((t) => (
          <Card key={t.name} className="p-6">
            <div className="flex gap-1 mb-3">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}</div>
            <p className="mb-5">"{t.quote}"</p>
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-muted-foreground">{t.role}</div>
          </Card>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Testimonials;
