import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, BarChart3 } from "lucide-react";

const steps = [
  { icon: Search, title: "Discover", desc: "We audit your business, audience & competition to find the biggest growth levers." },
  { icon: Lightbulb, title: "Strategize", desc: "Custom roadmap with KPIs, channels and timelines tailored to your goals." },
  { icon: Rocket, title: "Execute", desc: "Our specialists launch campaigns, build assets and ship code — fast." },
  { icon: BarChart3, title: "Optimize", desc: "Continuous testing & reporting so every rupee delivers more ROI." },
];

export const ProcessTimeline = () => (
  <div className="relative">
    <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-30" />
    <div className="grid md:grid-cols-4 gap-8">
      {steps.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          className="text-center relative"
        >
          <div className="relative z-10 w-24 h-24 mx-auto rounded-full gradient-primary flex items-center justify-center shadow-glow mb-5">
            <s.icon className="w-10 h-10 text-white" />
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground font-bold flex items-center justify-center text-sm">
              {i + 1}
            </div>
          </div>
          <h3 className="text-xl mb-2">{s.title}</h3>
          <p className="text-sm text-muted-foreground">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
);
