import { motion } from "framer-motion";

const brands = ["TechVista", "GlowCart", "NovaCorp", "PakBazaar", "FinEdge", "EduPro", "SwiftMart", "MediCare+"];

export const ClientMarquee = () => (
  <div className="overflow-hidden py-8 bg-secondary/40">
    <motion.div
      className="flex gap-16 whitespace-nowrap"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
    >
      {[...brands, ...brands].map((b, i) => (
        <span key={i} className="text-2xl md:text-3xl font-bold text-muted-foreground/60 hover:text-primary transition-smooth">
          {b}
        </span>
      ))}
    </motion.div>
  </div>
);
