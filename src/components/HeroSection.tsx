import { motion } from "framer-motion";
import { ArrowRight, Brain, Shield, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated orbs */}
      <div className="orb w-[500px] h-[500px] bg-cyan-glow top-1/4 -left-40 animate-pulse-glow" />
      <div className="orb w-[400px] h-[400px] bg-purple-glow bottom-1/4 -right-32 animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="orb w-[300px] h-[300px] bg-gold-glow top-1/3 right-1/4 animate-pulse-glow" style={{ animationDelay: "4s" }} />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            AI-Powered Multi-Agent Analysis
          </motion.div>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Validate Your{" "}
            <span className="gradient-text">Startup Idea</span>
            <br />
            Before You Build
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance">
            Three AI agents — Market Analyst, Brutal Critic, and Financial Expert — 
            dissect your idea and deliver a quantified viability score in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/validate">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-lg transition-all duration-300 glow-border flex items-center gap-2"
              >
                Validate My Idea
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-xl border border-border text-foreground font-display font-semibold text-lg hover:bg-secondary transition-all duration-300"
              >
                View Sample Report
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Agent cards preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              className="glass-card-hover p-6 text-center"
            >
              <div className={`w-12 h-12 rounded-xl bg-${agent.color}/10 flex items-center justify-center mx-auto mb-4`}>
                <agent.icon className={`w-6 h-6 text-${agent.color}`} />
              </div>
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
