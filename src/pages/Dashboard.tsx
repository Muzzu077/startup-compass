import { motion } from "framer-motion";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { TrendingUp, Shield, Brain, Download, ArrowLeft, AlertTriangle, CheckCircle, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Mock data for demo
const mockResult = {
  idea: "AI-powered personal finance app that uses behavioral psychology to help Gen-Z save money",
  classification: "Strong Potential",
  finalScore: 7.4,
  marketScore: 8.0,
  riskScore: 4.5,
  financialScore: 7.2,
  marketAnalysis: {
    directCompetitors: ["Mint", "YNAB", "Acorns", "Qapital"],
    indirectCompetitors: ["Robinhood", "Cash App"],
    saturation: "Medium",
    trends: ["AI-driven fintech", "Gen-Z financial literacy", "Gamified savings"],
    differentiationScore: 7.5,
    demandScore: 8.5,
    summary: "Strong demand driven by Gen-Z's growing interest in financial wellness. The behavioral psychology angle provides meaningful differentiation from existing budgeting apps.",
  },
  riskAnalysis: {
    failureReasons: [
      "Regulatory compliance costs in fintech are high",
      "User retention in finance apps averages below 30% after 90 days",
      "Competing with well-funded incumbents like Mint and YNAB",
    ],
    scalabilityIssues: ["Per-user AI inference costs", "Banking API integration complexity"],
    pivotStrategies: [
      "B2B2C through employer benefits programs",
      "White-label solution for banks targeting young customers",
      "Focus on financial education content as primary hook",
    ],
  },
  financialAnalysis: {
    revenueModel: "Freemium with premium AI insights at $4.99/mo is viable for Gen-Z price sensitivity.",
    costDrivers: ["AI/ML infrastructure", "Banking API fees", "Customer acquisition"],
    breakEvenComplexity: "Medium",
    fundingLevel: "Seed to Series A ($1-5M)",
    roiScore: 7.0,
  },
};

const radarData = [
  { metric: "Market Demand", value: 8.5, fullMark: 10 },
  { metric: "Differentiation", value: 7.5, fullMark: 10 },
  { metric: "Financial Viability", value: 7.2, fullMark: 10 },
  { metric: "ROI Potential", value: 7.0, fullMark: 10 },
  { metric: "Scalability", value: 6.5, fullMark: 10 },
  { metric: "Low Risk", value: 5.5, fullMark: 10 },
];

const barData = [
  { name: "Market", score: 8.0, fill: "hsl(190, 95%, 55%)" },
  { name: "Financial", score: 7.2, fill: "hsl(42, 95%, 55%)" },
  { name: "Risk", score: 4.5, fill: "hsl(0, 75%, 55%)" },
  { name: "Final", score: 7.4, fill: "hsl(150, 80%, 45%)" },
];

const getScoreColor = (score: number) => {
  if (score >= 7) return "text-success";
  if (score >= 4) return "text-warning";
  return "text-danger";
};

const getClassBadge = (classification: string) => {
  if (classification.includes("Strong")) return "bg-success/10 text-success border-success/30";
  if (classification.includes("Moderate")) return "bg-warning/10 text-warning border-warning/30";
  return "bg-danger/10 text-danger border-danger/30";
};

const Dashboard = () => {
  const data = mockResult;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative pt-24 pb-20">
        <div className="orb w-[400px] h-[400px] bg-cyan-glow -top-20 right-1/4 animate-pulse-glow" />
        <div className="orb w-[300px] h-[300px] bg-gold-glow bottom-1/3 -left-20 animate-pulse-glow" style={{ animationDelay: "2s" }} />

        <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4"
          >
            <div>
              <Link to="/validate" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-3 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Validator
              </Link>
              <h1 className="font-display text-3xl md:text-4xl font-bold">Validation Report</h1>
              <p className="text-muted-foreground mt-1 max-w-2xl text-sm">{data.idea}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl border border-border text-foreground font-medium flex items-center gap-2 hover:bg-secondary transition-all"
            >
              <Download className="w-4 h-4" /> Download PDF
            </motion.button>
          </motion.div>

          {/* Score cards row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <div className="glass-card p-6 text-center">
              <p className="text-muted-foreground text-xs uppercase tracking-wider mb-2">Final Score</p>
              <p className={`font-display text-4xl font-bold score-glow ${getScoreColor(data.finalScore)}`}>
                {data.finalScore}
              </p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium border ${getClassBadge(data.classification)}`}>
                {data.classification}
              </span>
            </div>
            {[
              { label: "Market Score", value: data.marketScore, icon: TrendingUp },
              { label: "Risk Score", value: data.riskScore, icon: Shield },
              { label: "Financial Score", value: data.financialScore, icon: Brain },
            ].map((card) => (
              <div key={card.label} className="glass-card p-6 text-center">
                <p className="text-muted-foreground text-xs uppercase tracking-wider mb-2">{card.label}</p>
                <p className={`font-display text-3xl font-bold ${getScoreColor(card.value)}`}>
                  {card.value}
                </p>
                <card.icon className="w-4 h-4 text-muted-foreground mx-auto mt-2" />
              </div>
            ))}
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-semibold text-foreground mb-4">Performance Radar</h3>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Radar dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.15} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-semibold text-foreground mb-4">Score Breakdown</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={barData} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <YAxis domain={[0, 10]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Agent Reports */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Agent A */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-sm">Agent A</h3>
                  <p className="text-primary text-xs">Market Analyst</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{data.marketAnalysis.summary}</p>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Competitors</p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.marketAnalysis.directCompetitors.map((c) => (
                      <span key={c} className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs">{c}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Trends</p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.marketAnalysis.trends.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Agent B */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-sm">Agent B</h3>
                  <p className="text-destructive text-xs">Brutal Critic</p>
                </div>
              </div>
              <div className="space-y-3">
                {data.riskAnalysis.failureReasons.map((r, i) => (
                  <div key={i} className="flex gap-2">
                    <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                    <p className="text-muted-foreground text-sm">{r}</p>
                  </div>
                ))}
                <div className="pt-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Pivot Strategies</p>
                  {data.riskAnalysis.pivotStrategies.map((s, i) => (
                    <div key={i} className="flex gap-2 mb-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <p className="text-foreground text-xs">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Agent C */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-sm">Agent C</h3>
                  <p className="text-accent text-xs">Financial Analyst</p>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-muted-foreground text-sm">{data.financialAnalysis.revenueModel}</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Break-even", value: data.financialAnalysis.breakEvenComplexity },
                    { label: "Funding", value: data.financialAnalysis.fundingLevel },
                    { label: "ROI Score", value: `${data.financialAnalysis.roiScore}/10` },
                  ].map((item) => (
                    <div key={item.label} className="bg-secondary rounded-lg p-2.5">
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="text-sm font-medium text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5">Cost Drivers</p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.financialAnalysis.costDrivers.map((c) => (
                      <span key={c} className="px-2 py-0.5 rounded-md bg-accent/10 text-accent text-xs">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
