import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Brain, Shield, TrendingUp, CheckCircle2, Zap, Globe, Star, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { useAuth } from "@/context/AuthContext";

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const stats = [
    { value: "1,200+", label: "Startups Validated" },
    { value: "94%", label: "Prediction Accuracy" },
    { value: "3 AI", label: "Expert Agents" },
    { value: "< 30s", label: "Analysis Time" },
  ];

  const agents = [
    {
      icon: TrendingUp,
      name: "Market Intelligence",
      role: "Lead Market Analyst",
      description: "Competitor deep-dives, demand scoring, market sizing, and differentiation gaps.",
      accent: "from-blue-500 to-indigo-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      score: "8.2",
    },
    {
      icon: Shield,
      name: "Risk & Vulnerability",
      role: "Senior Risk Advisor",
      description: "Failure mode analysis, defensibility scoring, execution risk assessment.",
      accent: "from-rose-500 to-red-600",
      bg: "bg-rose-50",
      border: "border-rose-200",
      score: "6.7",
    },
    {
      icon: Brain,
      name: "Financial Strategy",
      role: "Chief Financial Analyst",
      description: "Revenue modelling, unit economics, ROI potential and capital efficiency.",
      accent: "from-amber-500 to-orange-500",
      bg: "bg-amber-50",
      border: "border-amber-200",
      score: "7.5",
    },
  ];

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        ref={containerRef}
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
        style={{ background: "linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 40%, #f8f0ff 100%)" }}
      >
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(circle, #c7d2fe 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Large decorative blur blobs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, 8, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, #a5b4fc 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #c084fc 0%, transparent 70%)" }}
        />

        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-80px)]">

            {/* ── Left Column ── */}
            <motion.div style={{ y, opacity }} className="flex flex-col justify-center">

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-indigo-100 shadow-sm text-indigo-700 text-sm font-semibold mb-8 w-fit"
              >
                <motion.span
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-indigo-500 shrink-0"
                />
                AI-Powered Multi-Agent Analysis
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-5xl lg:text-7xl font-display font-black text-gray-900 leading-[1.05] tracking-tight mb-6"
              >
                Turn Your Idea
                <br />
                Into a{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #06b6d4 100%)" }}
                >
                  Viability Score
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg lg:text-xl text-gray-500 leading-relaxed max-w-lg mb-10"
              >
                Three specialized AI agents — Market Analyst, Risk Critic, and Financial Expert —
                independently dissect your startup idea and deliver an investor-grade report in seconds.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 mb-14"
              >
                <Link to="/validate">
                  <motion.button
                    whileHover={{ scale: 1.04, y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white text-lg shadow-xl shadow-indigo-200"
                    style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}
                  >
                    <Zap className="w-5 h-5" />
                    Validate My Idea Free
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </motion.button>
                </Link>
                <Link to={isAuthenticated ? "/validate" : "/login"}>
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-gray-700 text-lg bg-white border border-gray-200 shadow-sm hover:border-indigo-200 hover:text-indigo-700 transition-colors"
                  >
                    {isAuthenticated ? "Go to Dashboard" : "Sign In"}
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </motion.div>

              {/* Trust Signals */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-wrap items-center gap-6"
              >
                {[
                  "No credit card required",
                  "Results in 30 seconds",
                  "Investor-grade output",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* ── Right Column — Dashboard Mockup ── */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
              className="relative hidden lg:flex items-center justify-center"
            >
              {/* Floating decorative ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-[480px] h-[480px] rounded-full border border-dashed border-indigo-200 opacity-60"
              />

              {/* Main card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-indigo-100 border border-gray-100 overflow-hidden"
              >
                {/* Card top gradient bar */}
                <div className="h-1.5 w-full" style={{ background: "linear-gradient(90deg, #4f46e5, #7c3aed, #06b6d4)" }} />

                <div className="p-8">
                  {/* Score header */}
                  <div className="text-center mb-8">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                      Investor Readiness Index
                    </span>
                    {/* Gauge ring */}
                    <div className="relative w-36 h-36 mx-auto mt-6 mb-4 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 rounded-full border-[3px] border-dashed border-indigo-100"
                      />
                      <div className="w-24 h-24 rounded-full bg-indigo-50 flex flex-col items-center justify-center shadow-inner">
                        <motion.span
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.8, duration: 0.5 }}
                          className="text-4xl font-display font-black text-indigo-600"
                        >
                          7.8
                        </motion.span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">out of 10</span>
                      </div>
                    </div>
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 }}
                      className="inline-block px-5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-200"
                    >
                      Strong Potential
                    </motion.span>
                  </div>

                  {/* Agent results */}
                  <div className="space-y-3">
                    {[
                      { label: "Market Score", value: 8.2, color: "#4f46e5" },
                      { label: "Financial", value: 7.5, color: "#f59e0b" },
                      { label: "Risk Level", value: 4.2, color: "#ef4444" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="text-xs text-gray-500 w-24 shrink-0">{item.label}</span>
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.value * 10}%` }}
                            transition={{ delay: 1.2 + i * 0.2, duration: 0.8, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                        </div>
                        <span className="text-xs font-bold text-gray-700 w-6 text-right">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      3 agents active
                    </span>
                    <span>Generated in 28s</span>
                  </div>
                </div>
              </motion.div>

              {/* Floating mini badges */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg border border-gray-100 p-3 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-medium">Market Demand</p>
                  <p className="text-xs font-black text-gray-800">High</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg border border-gray-100 p-3 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Star className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-medium">Investor Score</p>
                  <p className="text-xs font-black text-gray-800">7.8 / 10</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────── */}
      <section className="py-10 border-y border-gray-100" style={{ background: "#fafbff" }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <p className="text-4xl font-display font-black text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AGENT CARDS ───────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #fafbff 0%, #f8f9ff 100%)" }}>
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-500 mb-4 block">The Intelligence Layer</span>
            <h2 className="text-5xl font-display font-black text-gray-900 mb-5">
              Three Elite AI Agents
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Each agent brings deep specialist expertise. Together they cover every angle of your startup's viability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {agents.map((agent, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg shadow-gray-100 relative overflow-hidden group cursor-default"
              >
                {/* Top gradient line */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${agent.accent}`} />

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${agent.bg} border ${agent.border} flex items-center justify-center mb-6`}>
                  <agent.icon className="w-7 h-7 text-gray-700" />
                </div>

                {/* Text */}
                <h3 className="font-display font-black text-gray-900 text-xl mb-1">{agent.name}</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">{agent.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{agent.description}</p>

                {/* Sample score */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-400">Sample Score</span>
                  <span className="text-lg font-black text-gray-800">{agent.score}<span className="text-xs text-gray-400 font-medium"> /10</span></span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 60%, #06b6d4 100%)" }}
        />
        {/* Decorative dots */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white/80 text-sm font-semibold mb-8 border border-white/20">
              <Globe className="w-4 h-4" />
              Free for all founders
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-black text-white mb-6 leading-tight">
              Your Next Big Idea
              <br />Deserves an Answer
            </h2>
            <p className="text-lg text-indigo-100 max-w-xl mx-auto mb-12">
              Stop guessing. Stop wasting months building the wrong thing. Get institutional-grade analysis in under 30 seconds.
            </p>
            <Link to="/validate">
              <motion.button
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-white font-black text-indigo-700 text-xl shadow-2xl shadow-indigo-900/30"
              >
                <Zap className="w-6 h-6" />
                Start Free Analysis
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
