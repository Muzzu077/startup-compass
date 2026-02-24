import { motion } from "framer-motion";
import { Lightbulb, Cpu, BarChart3, FileText, ArrowDown } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Describe Your Startup",
    description: "Enter your idea, target market, pricing model, and founder background to give the agents full context.",
    color: "#4f46e5",
    bg: "#eef2ff",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Agents Go to Work",
    description: "Three independent AI specialists simultaneously analyze market, risk, and financial viability.",
    color: "#7c3aed",
    bg: "#f5f3ff",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "Receive Your Score",
    description: "Get a quantified viability score from 0–10, investor classification, and a detailed breakdown.",
    color: "#0891b2",
    bg: "#ecfeff",
  },
  {
    icon: FileText,
    step: "04",
    title: "Download the Report",
    description: "Export a polished, investor-grade PDF briefing with all insights, red flags, and action recommendations.",
    color: "#059669",
    bg: "#ecfdf5",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "#ffffff" }}>
      {/* Faint background decoration */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-500 mb-4 block">How It Works</span>
          <h2 className="text-5xl font-display font-black text-gray-900 mb-5">
            From Idea to Insights
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}>
              in Four Steps
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-lg mx-auto">
            No spreadsheets. No guesswork. Just a clear, data-backed answer to "Should I build this?"
          </p>
        </motion.div>

        {/* Steps Layout */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-indigo-200 via-purple-200 to-cyan-200" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Mobile connector */}
                {i < steps.length - 1 && (
                  <div className="flex md:hidden items-center justify-center my-4">
                    <ArrowDown className="w-5 h-5 text-gray-300" />
                  </div>
                )}

                {/* Step icon */}
                <motion.div
                  whileHover={{ scale: 1.12, rotate: 5 }}
                  className="relative w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-lg z-10 transition-transform"
                  style={{ background: step.bg, border: `2px solid ${step.color}20` }}
                >
                  {/* Step number badge */}
                  <span
                    className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white shadow-sm"
                    style={{ background: step.color }}
                  >
                    {step.step}
                  </span>
                  <step.icon className="w-9 h-9" style={{ color: step.color }} />
                </motion.div>

                <h3 className="font-display font-black text-gray-900 text-lg mb-3 leading-tight">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
