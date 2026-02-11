import { motion } from "framer-motion";
import { ArrowRight, Brain, Shield, TrendingUp, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const floatingVariants = {
  animate: (i: number) => ({
    y: [0, -15, 0],
    rotate: [0, 2, -2, 0],
    transition: {
      y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
      rotate: { duration: 6 + i, repeat: Infinity, ease: "easeInOut" },
    },
  }),
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="orb w-[500px] h-[500px] bg-cyan-glow top-1/4 -left-40"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="orb w-[400px] h-[400px] bg-purple-glow bottom-1/4 -right-32"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], y: [0, -30, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="orb w-[300px] h-[300px] bg-gold-glow top-1/3 right-1/4"
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary) / 0.2) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.2) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating sparkles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={floatingVariants}
          animate="animate"
          className="absolute pointer-events-none"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 18}%`,
          }}
        >
          <Sparkles className="w-4 h-4 text-primary/20" />
        </motion.div>
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-8"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-primary"
            />
            AI-Powered Multi-Agent Analysis
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Validate Your{" "}
            <span className="gradient-text">Startup Idea</span>
            <br />
            Before You Build
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance">
            Three AI agents — Market Analyst, Brutal Critic, and Financial Expert — 
            dissect your idea and deliver a quantified viability score in seconds.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/validate">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-lg transition-all duration-300 glow-border flex items-center gap-2"
              >
                Validate My Idea
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </motion.button>
            </Link>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-xl border border-border text-foreground font-display font-semibold text-lg hover:bg-secondary transition-all duration-300"
              >
                View Sample Report
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Agent cards preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            {
              icon: TrendingUp,
              title: "Agent A",
              subtitle: "Market Research",
              description: "Competitor analysis, market saturation, demand scoring",
              color: "primary",
            },
            {
              icon: Shield,
              title: "Agent B",
              subtitle: "Brutal Critic",
              description: "Risk evaluation, failure analysis, pivot strategies",
              color: "destructive",
            },
            {
              icon: Brain,
              title: "Agent C",
              subtitle: "Financial Analyst",
              description: "Revenue model, cost drivers, ROI & feasibility",
              color: "accent",
            },
          ].map((agent, i) => (
            <motion.div
              key={agent.title}
              custom={i}
              variants={floatingVariants}
              animate="animate"
              whileHover={{ scale: 1.05, y: -8 }}
              className="glass-card-hover p-6 text-center cursor-default"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                className={`w-12 h-12 rounded-xl bg-${agent.color}/10 flex items-center justify-center mx-auto mb-4`}
              >
                <agent.icon className={`w-6 h-6 text-${agent.color}`} />
              </motion.div>
              <h3 className="font-display font-semibold text-foreground mb-1">{agent.title}</h3>
              <p className="text-primary text-sm font-medium mb-2">{agent.subtitle}</p>
              <p className="text-muted-foreground text-sm">{agent.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
