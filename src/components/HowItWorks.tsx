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

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const HowItWorks = () => {
  return (
    <section className="py-32 relative">
      <motion.div
        animate={{ scale: [1, 1.2, 1], x: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="orb w-[400px] h-[400px] bg-purple-glow top-0 left-1/4"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-5xl font-bold mb-4"
          >
            How It <span className="gradient-text">Works</span>
          </motion.h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From idea to actionable insights in four simple steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="relative text-center group"
            >
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
                  className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-transparent origin-left"
                />
              )}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/15 transition-colors"
              >
                <s.icon className="w-7 h-7 text-primary" />
              </motion.div>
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
