import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  TrendingUp,
  Shield,
  Brain,
  Download,
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
  FileText,
  Loader2,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useValidation } from "@/context/ValidationContext";
import ReportTemplate from "@/components/ReportTemplate";
import { AgentChat } from "@/components/AgentChat";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const getScoreColor = (score: number) => {
  if (score >= 7) return "text-success";
  if (score >= 4) return "text-warning";
  return "text-danger";
};

const getClassBadge = (classification: string) => {
  if (classification.includes("Strong"))
    return "bg-success/10 text-success border-success/30";
  if (classification.includes("Moderate"))
    return "bg-warning/10 text-warning border-warning/30";
  return "bg-danger/10 text-danger border-danger/30";
};

const Dashboard = () => {
  const { result } = useValidation();
  const navigate = useNavigate();
  const reportRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Redirect if no result
  useEffect(() => {
    if (!result) {
      navigate("/validate");
    }
  }, [result, navigate]);

  if (!result) return null;

  const { scores, marketAnalysis, riskAnalysis, financialAnalysis } = result;

  const radarData = [
    { metric: "Market Demand", value: marketAnalysis.demand_score, fullMark: 10 },
    { metric: "Differentiation", value: marketAnalysis.differentiation_score, fullMark: 10 },
    { metric: "Financial Viability", value: financialAnalysis.financial_feasibility_score, fullMark: 10 },
    { metric: "ROI Potential", value: financialAnalysis.roi_potential_score, fullMark: 10 },
    {
      metric: "Low Risk",
      value: Math.max(0, 10 - riskAnalysis.risk_score),
      fullMark: 10,
    },
  ];

  const barData = [
    { name: "Market", score: scores.market_score, fill: "hsl(190, 95%, 55%)" },
    { name: "Financial", score: scores.financial_score, fill: "hsl(42, 95%, 55%)" },
    { name: "Risk", score: scores.risk_score, fill: "hsl(0, 75%, 55%)" },
    { name: "Final", score: scores.final_viability_score, fill: "hsl(150, 80%, 45%)" },
  ];

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    setIsGenerating(true);

    try {
      // Small delay to ensure rendering
      await new Promise(resolve => setTimeout(resolve, 500));

      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Capture Page 1
      const page1Element = reportRef.current.querySelector("#report-page-1") as HTMLElement;
      if (page1Element) {
        const canvas1 = await html2canvas(page1Element, {
          scale: 2,
          useCORS: true,
          logging: false,
          windowWidth: 794, // A4 width at 96 DPI
        });
        const imgData1 = canvas1.toDataURL("image/png");
        pdf.addImage(imgData1, "PNG", 0, 0, pdfWidth, pdfHeight);
      }

      // Capture Page 2
      const page2Element = reportRef.current.querySelector("#report-page-2") as HTMLElement;
      if (page2Element) {
        pdf.addPage();
        const canvas2 = await html2canvas(page2Element, {
          scale: 2,
          useCORS: true,
          logging: false,
          windowWidth: 794,
        });
        const imgData2 = canvas2.toDataURL("image/png");
        pdf.addImage(imgData2, "PNG", 0, 0, pdfWidth, pdfHeight);
      }

      pdf.save(`startup-viability-report-${scores.final_viability_score}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hidden printable report template */}
      <div style={{ position: "absolute", top: "-9999px", left: "-9999px" }}>
        <ReportTemplate ref={reportRef} result={result} />
      </div>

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
              <Link
                to="/validate"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-3 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Validator
              </Link>
              <h1 className="font-display text-3xl md:text-4xl font-bold">
                Validation Report
              </h1>
              <p className="text-muted-foreground mt-1 max-w-2xl text-sm">
                {result.input.idea}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadPDF}
              disabled={isGenerating}
              className="px-6 py-3 rounded-xl border border-border text-foreground font-medium flex items-center gap-2 hover:bg-secondary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> Download PDF Report
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Score cards row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            {/* NO ref on this container anymore */}
            <div className="glass-card p-6 text-center">
              <p className="text-muted-foreground text-xs uppercase tracking-wider mb-2">
                Final Score
              </p>
              <p
                className={`font-display text-4xl font-bold score-glow ${getScoreColor(
                  scores.final_viability_score
                )}`}
              >
                {scores.final_viability_score}
              </p>
              <span
                className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium border ${getClassBadge(
                  scores.classification
                )}`}
              >
                {scores.classification}
              </span>
            </div>
            {[
              { label: "Market Score", value: scores.market_score, icon: TrendingUp },
              { label: "Risk Score", value: scores.risk_score, icon: Shield },
              { label: "Financial Score", value: scores.financial_score, icon: Brain },
            ].map((card) => (
              <div key={card.label} className="glass-card p-6 text-center">
                <p className="text-muted-foreground text-xs uppercase tracking-wider mb-2">
                  {card.label}
                </p>
                <p className={`font-display text-3xl font-bold ${getScoreColor(card.value)}`}>
                  {card.value}
                </p>
                <card.icon className="w-4 h-4 text-muted-foreground mx-auto mt-2" />
              </div>
            ))}
          </motion.div>

          {/* Validation Scorecard (New) */}
          {(financialAnalysis.green_lights?.length || riskAnalysis.red_flags?.length) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
            >
              {financialAnalysis.green_lights && financialAnalysis.green_lights.length > 0 && (
                <div className="glass-card p-6 border-success/20 bg-success/5">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <h3 className="font-display font-semibold text-success">Green Lights</h3>
                  </div>
                  <ul className="space-y-3">
                    {financialAnalysis.green_lights.map((gl, i) => (
                      <li key={i} className="flex gap-3 text-sm text-foreground/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0 mt-1.5" />
                        {gl}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {riskAnalysis.red_flags && riskAnalysis.red_flags.length > 0 && (
                <div className="glass-card p-6 border-danger/20 bg-danger/5">
                  <div className="flex items-center gap-2 mb-4">
                    <XCircle className="w-5 h-5 text-danger" />
                    <h3 className="font-display font-semibold text-danger">Red Flags</h3>
                  </div>
                  <ul className="space-y-3">
                    {riskAnalysis.red_flags.map((rf, i) => (
                      <li key={i} className="flex gap-3 text-sm text-foreground/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0 mt-1.5" />
                        {rf}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}

          {/* Executive Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground">
                Executive Summary
              </h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {scores.executive_summary}
            </p>
            <div className="mt-4 p-4 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                Investment Recommendation
              </p>
              <p className="text-foreground text-sm">{scores.investment_recommendation}</p>
            </div>
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-semibold text-foreground mb-4">
                Performance Radar
              </h3>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="metric"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  />
                  <Radar
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-semibold text-foreground mb-4">
                Score Breakdown
              </h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={barData} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  />
                  <YAxis
                    domain={[0, 10]}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  />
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
                  <h3 className="font-display font-semibold text-foreground text-sm">
                    Agent A
                  </h3>
                  <p className="text-primary text-xs">Market Analyst</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                {marketAnalysis.market_summary}
              </p>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    Direct Competitors
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {marketAnalysis.direct_competitors.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    Indirect Competitors
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {marketAnalysis.indirect_competitors.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    Trends
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {marketAnalysis.industry_trends.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-secondary rounded-lg p-2">
                    <p className="text-[10px] text-muted-foreground">Saturation</p>
                    <p className="text-xs font-medium text-foreground">
                      {marketAnalysis.market_saturation}
                    </p>
                  </div>
                  <div className="bg-secondary rounded-lg p-2">
                    <p className="text-[10px] text-muted-foreground">Demand</p>
                    <p className="text-xs font-medium text-foreground">
                      {marketAnalysis.demand_score}/10
                    </p>
                  </div>
                </div>

                {marketAnalysis.market_factors && marketAnalysis.market_factors.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 mt-4">
                      Market Factors
                    </p>
                    <ul className="space-y-1 mt-1">
                      {marketAnalysis.market_factors.map((f, i) => (
                        <li key={i} className="text-xs text-foreground flex gap-2 items-start">
                          <span className="text-primary mt-0.5">•</span> <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {marketAnalysis.target_demographics && marketAnalysis.target_demographics.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 mt-2">
                      Target Demographics
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {marketAnalysis.target_demographics.map((d) => (
                        <span key={d} className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-[10px]">{d}</span>
                      ))}
                    </div>
                  </div>
                )}

                {marketAnalysis.research_sources && marketAnalysis.research_sources.length > 0 && (
                  <div className="mt-4 p-3 bg-secondary/50 rounded-lg border border-border/50">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                      Research Sources
                    </p>
                    <ul className="space-y-1">
                      {marketAnalysis.research_sources.map((source, i) => (
                        <li key={i} className="text-[10px] text-muted-foreground flex gap-1.5 items-center">
                          <FileText className="w-3 h-3" /> {source}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <AgentChat agentType="market" />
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
                  <h3 className="font-display font-semibold text-foreground text-sm">
                    Agent B
                  </h3>
                  <p className="text-destructive text-xs">Brutal Critic</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Failure Risks
                  </p>
                  {riskAnalysis.failure_reasons.map((r, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                      <p className="text-muted-foreground text-sm">{r}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Scalability Issues
                  </p>
                  {riskAnalysis.scalability_issues.map((s, i) => (
                    <div key={i} className="flex gap-2 mb-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-destructive/60 shrink-0 mt-0.5" />
                      <p className="text-foreground text-xs">{s}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Weakness Analysis</p>
                  <p className="text-foreground text-xs leading-relaxed">
                    {riskAnalysis.weakness_analysis}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Pivot Strategies
                  </p>
                  {riskAnalysis.pivot_strategies.map((s, i) => (
                    <div key={i} className="flex gap-2 mb-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <p className="text-foreground text-xs">{s}</p>
                    </div>
                  ))}
                </div>

                {riskAnalysis.key_concerns && riskAnalysis.key_concerns.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 mt-4">
                      Key Concerns
                    </p>
                    {riskAnalysis.key_concerns.map((s, i) => (
                      <div key={i} className="flex gap-2 mb-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-warning/80 shrink-0 mt-0.5" />
                        <p className="text-foreground text-xs">{s}</p>
                      </div>
                    ))}
                  </div>
                )}

                {riskAnalysis.execution_factors && riskAnalysis.execution_factors.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 mt-2">
                      Execution Factors
                    </p>
                    <ul className="space-y-1">
                      {riskAnalysis.execution_factors.map((f, i) => (
                        <li key={i} className="text-xs text-foreground flex gap-2 items-start">
                          <span className="text-destructive mt-0.5">•</span> <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {riskAnalysis.technology_assessment && (
                  <div className="bg-destructive/5 border border-destructive/10 rounded-lg p-3 mt-2">
                    <p className="text-[10px] text-destructive uppercase tracking-wider mb-1">Tech & Engineering</p>
                    <p className="text-foreground text-xs leading-relaxed">
                      {riskAnalysis.technology_assessment}
                    </p>
                  </div>
                )}

                {riskAnalysis.legal_regulatory_risks && riskAnalysis.legal_regulatory_risks.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 mt-2">
                      Legal & Regulatory Risks
                    </p>
                    {riskAnalysis.legal_regulatory_risks.map((r, i) => (
                      <div key={i} className="flex gap-2 mb-1.5">
                        <Shield className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                        <p className="text-muted-foreground text-xs">{r}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <AgentChat agentType="critic" />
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
                  <h3 className="font-display font-semibold text-foreground text-sm">
                    Agent C
                  </h3>
                  <p className="text-accent text-xs">Financial Analyst</p>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-muted-foreground text-sm">
                  {financialAnalysis.revenue_model_evaluation}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Break-even", value: financialAnalysis.break_even_complexity },
                    { label: "Funding", value: financialAnalysis.funding_requirement_level },
                    { label: "ROI Score", value: `${financialAnalysis.roi_potential_score}/10` },
                    {
                      label: "Feasibility",
                      value: `${financialAnalysis.financial_feasibility_score}/10`,
                    },
                  ].map((item) => (
                    <div key={item.label} className="bg-secondary rounded-lg p-2.5">
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="text-sm font-medium text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5">
                    Cost Drivers
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {financialAnalysis.major_cost_drivers.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded-md bg-accent/10 text-accent text-xs"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {financialAnalysis.key_strengths && financialAnalysis.key_strengths.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 mt-4">
                      Key Strengths
                    </p>
                    <ul className="space-y-1">
                      {financialAnalysis.key_strengths.map((s, i) => (
                        <li key={i} className="text-xs text-foreground flex gap-2 items-start">
                          <span className="text-accent mt-0.5">•</span> <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {financialAnalysis.revenue_projections && (
                  <div className="bg-accent/5 border border-accent/10 rounded-lg p-3 mt-2">
                    <p className="text-[10px] text-accent uppercase tracking-wider mb-1">Revenue Projections</p>
                    <p className="text-foreground text-xs leading-relaxed">
                      {financialAnalysis.revenue_projections}
                    </p>
                  </div>
                )}

                {financialAnalysis.strategic_opportunities && financialAnalysis.strategic_opportunities.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 mt-2">
                      Strategic Opportunities
                    </p>
                    {financialAnalysis.strategic_opportunities.map((o, i) => (
                      <div key={i} className="flex gap-2 mb-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-accent/80 shrink-0 mt-0.5" />
                        <p className="text-foreground text-xs">{o}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <AgentChat agentType="financial" />
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
