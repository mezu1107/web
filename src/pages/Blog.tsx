import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";

const posts = [
  { slug: "seo-tips-2026", title: "10 SEO Tips That Actually Work in 2026", excerpt: "Forget outdated advice. Here are the SEO tactics moving the needle today.", date: "May 1, 2026", cat: "SEO" },
  { slug: "digital-marketing-guide-pakistan", title: "The Complete Digital Marketing Guide for Pakistani Businesses", excerpt: "Everything you need to know to compete and win online in Pakistan.", date: "Apr 22, 2026", cat: "Marketing" },
  { slug: "scale-business-online", title: "How to Scale Your Business Online (Without Burning Cash)", excerpt: "A practical playbook for sustainable, profitable growth.", date: "Apr 10, 2026", cat: "Growth" },
  { slug: "google-ads-vs-meta-ads", title: "Google Ads vs Meta Ads: Where Should You Spend?", excerpt: "Honest pros, cons, and a framework for picking the right channel.", date: "Mar 28, 2026", cat: "Ads" },
  { slug: "website-conversion-rate", title: "12 Ways to Double Your Website Conversion Rate", excerpt: "Small UX tweaks that translate to real revenue.", date: "Mar 15, 2026", cat: "Conversion" },
];

const Blog = () => (
  <PageLayout title="Blog — Digital Marketing Insights | AM Enterprises" description="SEO tips, digital marketing guides, and business growth strategies from our experts." canonical="/blog">
    <section className="gradient-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center"><h1 className="text-4xl md:text-6xl mb-4">Insights & Resources</h1><p className="opacity-90">Sharp ideas to grow your business.</p></div>
    </section>
    <section className="py-16">
      <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => (
          <Card key={p.slug} className="overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-smooth">
            <div className="h-44 gradient-primary" />
            <div className="p-6">
              <div className="text-xs font-semibold text-accent uppercase mb-2">{p.cat} • {p.date}</div>
              <h3 className="text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{p.excerpt}</p>
              <Link to="/contact" className="text-primary font-semibold text-sm">Read more →</Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Blog;
