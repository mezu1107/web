import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

const Services = () => (
  <PageLayout title="Services — Digital Marketing & Software | AM Enterprises" description="Explore our full range of services: SEO, digital marketing, web & app development, branding and more." canonical="/services">
    <section className="gradient-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl mb-4">Our Services</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">End-to-end digital growth services tailored to your business goals.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <Card key={s.slug} className="p-6 hover:shadow-elegant hover:-translate-y-1 transition-smooth flex flex-col">
            <h3 className="text-xl mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 flex-1">{s.short}</p>
            <div className="text-sm font-semibold text-primary mb-4">{s.pricing}</div>
            <Button asChild variant="hero" size="sm"><Link to={`/services/${s.slug}`}>View Details <ArrowRight /></Link></Button>
          </Card>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Services;
