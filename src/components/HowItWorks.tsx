import { motion } from "framer-motion";
import { Lightbulb, Cpu, BarChart3, FileText } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Submit Your Idea",
    description: "Describe your startup concept, target market, and pricing model.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Agents Analyze",
    description: "Three specialized agents independently evaluate your idea.",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "Get Your Score",
    description: "Receive a quantified viability score from 0-10 with classification.",
  },
  {
    icon: FileText,
    step: "04",
    title: "Download Report",
    description: "Get a detailed PDF with insights, risks, and recommendations.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-32 relative">
      <div className="orb w-[400px] h-[400px] bg-purple-glow top-0 left-1/4 animate-pulse-glow" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From idea to actionable insights in four simple steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="text-xs font-mono text-primary/60 uppercase tracking-widest">{s.step}</span>
              <h3 className="font-display font-semibold text-foreground mt-1 mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
