import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const tiers = [
  {
    name: "Starter",
    price: "45,000",
    desc: "Perfect for small businesses ready to grow.",
    features: ["1-page website", "Basic SEO setup", "Social media starter kit", "Monthly report"],
  },
  {
    name: "Growth",
    price: "120,000",
    desc: "Most popular — built to scale revenue.",
    features: ["Multi-page website", "Full SEO + content", "Social + Google Ads", "Lead automation", "Bi-weekly strategy calls"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "Full digital transformation & custom software.",
    features: ["Custom web/app dev", "Dedicated account manager", "AI integrations", "24/7 priority support", "Quarterly business reviews"],
  },
];

export const PricingTiers = () => (
  <div className="grid md:grid-cols-3 gap-6">
    {tiers.map((t, i) => (
      <motion.div
        key={t.name}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1, duration: 0.5 }}
      >
        <Card className={`p-8 h-full relative transition-smooth hover:-translate-y-2 ${t.featured ? "border-2 border-primary shadow-elegant" : "shadow-card"}`}>
          {t.featured && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-white text-xs font-bold flex items-center gap-1">
              <Crown className="w-3 h-3" /> MOST POPULAR
            </div>
          )}
          <h3 className="text-2xl mb-2">{t.name}</h3>
          <p className="text-sm text-muted-foreground mb-5">{t.desc}</p>
          <div className="mb-6">
            <span className="text-4xl font-extrabold text-gradient">
              {t.price === "Custom" ? "Custom" : `PKR ${t.price}`}
            </span>
            {t.price !== "Custom" && <span className="text-muted-foreground text-sm">/mo</span>}
          </div>
          <ul className="space-y-3 mb-8">
            {t.features.map((f) => (
              <li key={f} className="flex gap-2 text-sm">
                <Check className="w-5 h-5 text-accent shrink-0" /> {f}
              </li>
            ))}
          </ul>
          <Button asChild variant={t.featured ? "hero" : "outline"} className="w-full">
            <Link to="/contact">Get Started</Link>
          </Button>
        </Card>
      </motion.div>
    ))}
  </div>
);
