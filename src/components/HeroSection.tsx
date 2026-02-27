import { motion } from "framer-motion";
import {
  ArrowUpRight, TrendingUp, Shield, Brain,
  CheckCircle2, Zap, BarChart3, Target
} from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { useAuth } from "@/context/AuthContext";

// ── Stagger container ────────────────────────────────────────
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  const ref = useRef<HTMLElement>(null);

  const capabilities = [
    { icon: TrendingUp, label: "Market Intelligence", value: "8.4 / 10" },
    { icon: Shield, label: "Risk Vulnerability", value: "Low-Med" },
    { icon: Brain, label: "Financial Feasibility", value: "Positive" },
    { icon: Target, label: "Investor Score", value: "7.9 / 10" },
  ];

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════ */}
      <section
        ref={ref}
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
      >
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

        {/* Radial warm glow — top-right */}
        <div
          className="absolute top-0 right-0 w-[55vw] h-[55vw] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, hsl(var(--accent) / 0.07) 0%, transparent 70%)",
          }}
        />
        {/* Radial cool glow — bottom-left */}
        <div
          className="absolute bottom-0 left-0 w-[40vw] h-[40vw] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary) / 0.05) 0%, transparent 70%)",
          }}
        />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 xl:gap-24 items-center min-h-[calc(100vh-80px)]">

            {/* ── LEFT: Editorial hero copy ── */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="flex flex-col justify-center max-w-3xl"
            >
              {/* Overline pill */}
              <motion.div variants={fadeUp} className="mb-8">
                <span className="editorial-label inline-flex items-center gap-2">
                  <span
                    className="w-5 h-px"
                    style={{ background: "hsl(var(--accent))" }}
                  />
                  Multi-Agent AI Analysis
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                className="font-display text-[clamp(2.8rem,6vw,5.5rem)] font-black leading-[1.0] tracking-tight text-foreground mb-6"
              >
                Know If Your<br />
                Startup Will<br />
                <em
                  className="not-italic"
                  style={{ color: "hsl(var(--accent))" }}
                >
                  Succeed
                </em>{" "}
                or Fail.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-lg leading-relaxed max-w-xl mb-10"
              >
                Three elite AI agents — Market Analyst, Risk Critic, Financial Strategist —
                deliver an investor-grade viability report in under 30 seconds.
                No guesswork. No spreadsheets.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/validate">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm transition-all"
                    style={{
                      background: "hsl(var(--accent))",
                      color: "white",
                      boxShadow: "0 4px 20px -4px hsl(var(--accent) / 0.5)",
                    }}
                  >
                    <Zap className="w-4 h-4" />
                    Validate Free
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </motion.button>
                </Link>
                <Link to={isAuthenticated ? "/dashboard" : "/login"}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border border-border text-foreground hover:bg-secondary transition-all"
                  >
                    {isAuthenticated ? "Open Dashboard" : "Sign In"}
                  </motion.button>
                </Link>
              </motion.div>

              {/* Trust row */}
              <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6">
                {[
                  "No credit card",
                  "Results in 30s",
                  "Investor-grade output",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 editorial-label">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: "hsl(var(--success))" }} />
                    {item}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* ── RIGHT: Score card mockup ── */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="show"
              className="hidden lg:block"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* Main card */}
                <div
                  className="rounded-2xl border border-border p-7 relative overflow-hidden"
                  style={{ background: "hsl(var(--card))" }}
                >
                  {/* Top copper line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: "linear-gradient(90deg, hsl(var(--accent)), hsl(var(--primary)))" }}
                  />

                  <p className="editorial-label mb-5">Investor Readiness Index</p>

                  {/* Score clock face */}
                  <div className="flex items-end gap-3 mb-8">
                    <div>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5, ease: "backOut" }}
                        className="font-display text-7xl font-black leading-none text-foreground"
                      >
                        7.8
                      </motion.span>
                    </div>
                    <div className="pb-2">
                      <p className="text-xs text-muted-foreground mb-1">out of 10</p>
                      <span
                        className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          background: "hsl(142 71% 45% / 0.12)",
                          color: "hsl(var(--success))",
                          border: "1px solid hsl(142 71% 45% / 0.25)"
                        }}
                      >
                        Strong Potential
                      </span>
                    </div>
                  </div>

                  {/* Metric bars */}
                  <div className="space-y-4 mb-6">
                    {[
                      { label: "Market Score", value: 84, color: "hsl(var(--accent))" },
                      { label: "Financial Fit", value: 75, color: "hsl(var(--primary))" },
                      { label: "Risk Index", value: 42, color: "hsl(var(--destructive))" },
                    ].map((m, i) => (
                      <div key={i}>
                        <div className="flex justify-between mb-1.5">
                          <span className="text-xs text-muted-foreground font-medium">{m.label}</span>
                          <span className="text-xs font-bold text-foreground">{m.value}%</span>
                        </div>
                        <div className="h-1 bg-secondary rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${m.value}%` }}
                            transition={{ delay: 0.6 + i * 0.15, duration: 0.9, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ background: m.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 flex justify-between items-center">
                    <span className="editorial-label flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "hsl(var(--success))", boxShadow: "0 0 4px hsl(var(--success))" }}
                      />
                      3 agents active
                    </span>
                    <span className="text-xs text-muted-foreground">28s analysis</span>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  initial={{ opacity: 0, x: 20, y: -10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="absolute -top-5 -right-5 rounded-xl border border-border p-3 flex items-center gap-2.5 shadow-lg"
                  style={{ background: "hsl(var(--card))" }}
                >
                  <TrendingUp className="w-4 h-4 shrink-0" style={{ color: "hsl(var(--accent))" }} />
                  <div>
                    <p className="editorial-label leading-none mb-0.5">Market Demand</p>
                    <p className="text-xs font-bold text-foreground">High</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 1.1 }}
                  className="absolute -bottom-5 -left-5 rounded-xl border border-border p-3 flex items-center gap-2.5 shadow-lg"
                  style={{ background: "hsl(var(--card))" }}
                >
                  <BarChart3 className="w-4 h-4 shrink-0" style={{ color: "hsl(var(--primary))" }} />
                  <div>
                    <p className="editorial-label leading-none mb-0.5">Report Ready</p>
                    <p className="text-xs font-bold text-foreground">Download PDF</p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════════════════ */}
      <section className="border-y border-border">
        <div className="container mx-auto px-6 lg:px-12 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-border">
            {[
              { n: "1,200+", label: "Startups Validated" },
              { n: "94%", label: "Prediction Accuracy" },
              { n: "3", label: "Elite AI Agents" },
              { n: "< 30s", label: "Analysis Time" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="text-center md:px-8"
              >
                <p className="font-display text-4xl font-black text-foreground mb-1">{s.n}</p>
                <p className="editorial-label">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          AGENT CAPABILITIES
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-12">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mb-20"
          >
            <span className="editorial-label block mb-4">The Intelligence Layer</span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-foreground leading-tight">
              Three Agents.<br />
              One Verdict.
            </h2>
          </motion.div>

          {/* Agent cards — asymmetric layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                letter: "A",
                name: "Market Intelligence",
                role: "Market Research Agent",
                bullets: [
                  "Competitor & saturation analysis",
                  "Demand scoring & market sizing",
                  "Differentiation gap identification",
                  "Partnership & growth opportunities",
                ],
                highlight: true,
              },
              {
                icon: Shield,
                letter: "B",
                name: "Risk & Vulnerability",
                role: "Critical Risk Advisor",
                bullets: [
                  "Failure mode detection",
                  "Execution & timing risks",
                  "Defensibility score",
                  "Pivot strategy candidates",
                ],
                highlight: false,
              },
              {
                icon: Brain,
                letter: "C",
                name: "Financial Strategy",
                role: "Financial Analyst",
                bullets: [
                  "Revenue model evaluation",
                  "Unit economics & burn rate",
                  "Funding requirement estimate",
                  "ROI & payback projections",
                ],
                highlight: false,
              },
            ].map((agent, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                whileHover={{ y: -5 }}
                className={`relative rounded-2xl border p-8 transition-all duration-300 ${agent.highlight
                  ? "border-accent/30 bg-card shadow-lg"
                  : "border-border bg-card hover:border-accent/20"
                  }`}
                style={agent.highlight ? {
                  boxShadow: "0 8px 40px -12px hsl(var(--accent) / 0.2)"
                } : {}}
              >
                {agent.highlight && (
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                    style={{ background: "hsl(var(--accent))" }}
                  />
                )}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-black text-lg"
                    style={{
                      background: agent.highlight
                        ? "hsl(var(--accent) / 0.12)"
                        : "hsl(var(--secondary))",
                      color: agent.highlight ? "hsl(var(--accent))" : "hsl(var(--muted-foreground))"
                    }}
                  >
                    {agent.letter}
                  </div>
                  <agent.icon
                    className="w-5 h-5"
                    style={{ color: "hsl(var(--muted-foreground))" }}
                  />
                </div>
                <h3 className="font-display font-black text-xl text-foreground mb-1">
                  {agent.name}
                </h3>
                <p className="editorial-label mb-6">{agent.role}</p>
                <ul className="space-y-2.5">
                  {agent.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                        style={{ background: "hsl(var(--accent))" }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          HOW IT WORKS — horizontal numbered steps
      ═══════════════════════════════════════════════════ */}
      <section className="py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mb-20"
          >
            <span className="editorial-label block mb-4">Process</span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-foreground leading-tight">
              Four Steps to<br />
              Clarity.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {[
              { n: "01", title: "Describe", body: "Tell us your startup idea, target market, and pricing model." },
              { n: "02", title: "AI Agents Run", body: "Three specialists independently analyze every angle simultaneously." },
              { n: "03", title: "Score Arrives", body: "Receive a quantified 0–10 viability score with investor classification." },
              { n: "04", title: "Download", body: "Export a polished PDF briefing with insights, risks, and next actions." },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative"
              >
                <div
                  className="font-display text-6xl font-black mb-4 leading-none select-none"
                  style={{ color: "hsl(var(--accent) / 0.18)" }}
                >
                  {step.n}
                </div>
                <h3 className="font-display text-xl font-black text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA STRIP
      ═══════════════════════════════════════════════════ */}
      <section
        className="py-28 border-t border-border relative overflow-hidden"
      >
        {/* Subtle texture from bg-grid */}
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(var(--accent) / 0.05) 0%, transparent 70%)" }}
        />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <span className="editorial-label block mb-5">Ready?</span>
            <h2 className="font-display text-5xl md:text-6xl font-black text-foreground leading-tight mb-6">
              Stop Guessing.<br />
              Start Knowing.
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
              Free. Investor-grade. Under 30 seconds.
              The clearest signal you'll find before you build.
            </p>
            <Link to="/validate">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-base transition-all"
                style={{
                  background: "hsl(var(--accent))",
                  boxShadow: "0 8px 30px -6px hsl(var(--accent) / 0.6)"
                }}
              >
                <Zap className="w-5 h-5" />
                Validate Your Idea — It's Free
                <ArrowUpRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
