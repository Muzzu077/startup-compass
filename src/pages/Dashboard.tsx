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
import * as Accordion from "@radix-ui/react-accordion";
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
  XCircle,
  Activity,
  Zap,
  Target,
  Clock,
  ChevronDown
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useValidation } from "@/context/ValidationContext";
import { useAuth } from "@/context/AuthContext";
import ReportTemplate from "@/components/ReportTemplate";
import { AgentChat } from "@/components/AgentChat";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { trackReportDownload } from "@/services/trustflowService";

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
  const { user } = useAuth();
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

  const riskHeatmapData = [
    { metric: "Market Risk", value: riskAnalysis.market_risk_score || (riskAnalysis.risk_score / 2), fullMark: 10 },
    { metric: "Execution Risk", value: riskAnalysis.execution_risk_score || (riskAnalysis.risk_score / 2), fullMark: 10 },
    { metric: "Financial Risk", value: riskAnalysis.financial_risk_score || (riskAnalysis.risk_score / 2), fullMark: 10 },
    { metric: "Tech Risk", value: riskAnalysis.tech_risk_score || 5, fullMark: 10 },
    { metric: "Regulatory Risk", value: riskAnalysis.regulatory_risk_score || 3, fullMark: 10 },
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

      // Capture all 5 pages via loop
      for (let i = 1; i <= 5; i++) {
        const pageElement = reportRef.current.querySelector(`#report-page-${i}`) as HTMLElement;
        if (pageElement) {
          if (i > 1) {
            pdf.addPage();
          }
          const canvas = await html2canvas(pageElement, {
            scale: 2,
            useCORS: true,
            logging: false,
            windowWidth: 794, // A4 width at 96 DPI
          });
          const imgData = canvas.toDataURL("image/png");
          pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        }
      }

      pdf.save(`startup-viability-report-${scores.final_viability_score}.pdf`);
      // TrustFlow: track report download
      trackReportDownload(user?.id || "", scores.final_viability_score);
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
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-3 transition-colors px-3 py-1.5 rounded-full bg-secondary/50 border border-border"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Validation Engine
              </Link>
              <div className="flex items-center gap-3">
                <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                  Intelligence <span className="gradient-text-cyan">Console</span>
                </h1>
                <span className="px-2 py-1 rounded bg-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase border border-primary/30">
                  v2.1
                </span>
              </div>
              <p className="text-muted-foreground mt-2 max-w-2xl text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" /> {result.input.idea}
              </p>
              <p className="text-muted-foreground/60 text-[10px] mt-2 flex items-center gap-1 uppercase tracking-wider">
                <Clock className="w-3 h-3" /> Analysis Timestamp: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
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

          {/* V2 Command Center Top Section - Desktop 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">

            {/* Primary Gauge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-5 glass-card p-8 flex flex-col justify-center items-center relative overflow-hidden text-center rounded-3xl bg-gradient-to-b from-card to-secondary/30"
            >
              <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-cyan-400 via-primary to-purple-500 opacity-50" />

              <h2 className="text-sm uppercase text-muted-foreground tracking-[0.2em] font-bold mb-6">
                Investor Readiness Index
              </h2>

              <div className="relative w-[200px] h-[200px] flex items-center justify-center mb-6">
                {/* Decorative rotating rings */}
                <div className="absolute inset-0 rounded-full border-[3px] border-dashed border-primary/20 animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-primary/10 animate-[spin_15s_linear_infinite_reverse]" />

                {/* Central Score */}
                <div className="relative z-10 flex flex-col items-center shadow-[0_0_60px_-15px_rgba(79,70,229,0.3)] bg-card border border-border w-32 h-32 rounded-full justify-center">
                  <span className={`text-6xl font-display font-bold tracking-tight ${getScoreColor(scores.final_viability_score)}`}>
                    {scores.final_viability_score}
                  </span>
                  <span className="text-muted-foreground text-[10px] uppercase tracking-widest mt-1 font-semibold">
                    Out of 10
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 w-full">
                <span className={`inline-block px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest shadow-sm ${getClassBadge(scores.classification)}`}>
                  {scores.classification}
                </span>

                {/* V2 Metrics: Confidence & Alignment Bars */}
                <div className="w-full grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-border/50">
                  <div className="flex flex-col items-center text-center">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">
                      AI Confidence
                    </span>
                    <span className="text-2xl font-display font-bold text-foreground">
                      {scores.confidence_index ?? 85}%
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center border-l border-border/50">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">
                      Founder Match
                    </span>
                    <span className="text-2xl font-display font-bold text-foreground">
                      {scores.founder_alignment_score ?? 7.5}/10
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Validation Scorecard: Vertical Stack on Mobile, Next Column on Desktop */}
            <div className="lg:col-span-7 flex flex-col gap-6 w-full">
              {(financialAnalysis.green_lights?.length || riskAnalysis.red_flags?.length) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="flex flex-col gap-6 w-full"
                >
                  {financialAnalysis.green_lights && financialAnalysis.green_lights.length > 0 && (
                    <div className="glass-card p-6 border-l-4 border-l-success bg-success/10 shadow-sm rounded-2xl w-full">
                      <div className="flex items-center gap-2 mb-4 mt-1">
                        <CheckCircle2 className="w-6 h-6 text-success fill-success/20" />
                        <h3 className="font-display font-bold text-success text-base uppercase tracking-wider">Green Lights</h3>
                      </div>
                      <ul className="space-y-3">
                        {financialAnalysis.green_lights.map((gl, i) => (
                          <li key={i} className="flex gap-3 text-sm text-foreground/90 leading-relaxed font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0 mt-2" />
                            {gl}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {riskAnalysis.red_flags && riskAnalysis.red_flags.length > 0 && (
                    <div className="glass-card p-6 border-l-4 border-l-danger bg-danger/10 shadow-sm rounded-2xl w-full">
                      <div className="flex items-center gap-2 mb-4 mt-1">
                        <AlertTriangle className="w-6 h-6 text-danger fill-danger/20" />
                        <h3 className="font-display font-bold text-danger text-base uppercase tracking-wider">Red Flags</h3>
                      </div>
                      <ul className="space-y-3">
                        {riskAnalysis.red_flags.map((rf, i) => (
                          <li key={i} className="flex gap-3 text-sm text-foreground/90 leading-relaxed font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0 mt-2" />
                            {rf}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {/* Executive Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card p-8 mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground">
                Executive Summary
              </h3>
            </div>
            <p className="text-foreground/90 text-[15px] leading-relaxed mb-6 pl-1">
              {scores.executive_summary}
            </p>
            <div className="p-5 rounded-2xl bg-secondary border border-border/50">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">
                Investment Recommendation
              </p>
              <p className="text-foreground text-sm font-medium leading-relaxed">
                {scores.investment_recommendation}
              </p>
            </div>
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 w-full overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-bold text-foreground mb-6">
                Risk Heatmap
              </h3>
              <div className="w-full flex justify-center">
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={riskHeatmapData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis
                      dataKey="metric"
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11, fontWeight: 500 }}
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
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-bold text-foreground mb-6">
                Score Breakdown
              </h3>
              <div className="w-full min-h-[300px]">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData} barSize={32} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11, fontWeight: 500 }}
                      axisLine={false}
                      tickLine={false}
                      dy={10}
                    />
                    <YAxis
                      domain={[0, 10]}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'hsl(var(--secondary))', opacity: 0.4 }}
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "12px",
                        color: "hsl(var(--foreground))",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
                      }}
                    />
                    <Bar dataKey="score" radius={[8, 8, 8, 8]} fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* Agent Reports (Mobile-First Accordion) */}
          <div className="w-full mb-8">
            <h2 className="text-xl font-display font-bold text-foreground mb-4 pl-1">
              Deep Intelligence Analysis
            </h2>
            <Accordion.Root type="single" defaultValue="market" collapsible className="space-y-4">

              {/* Agent A: Market Intelligence */}
              <Accordion.Item value="market" className="glass-card overflow-hidden data-[state=open]:ring-2 data-[state=open]:ring-primary/20 transition-shadow">
                <Accordion.Header className="flex">
                  <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left bg-card/50 hover:bg-secondary/30 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-sm group-data-[state=open]:bg-primary group-data-[state=open]:text-white transition-colors">
                        <TrendingUp className="w-6 h-6 text-primary group-data-[state=open]:text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-foreground text-base">
                          Market Intelligence
                        </h3>
                        <p className="text-primary text-xs font-medium">Lead Market Analyst</p>
                      </div>
                    </div>
                    <ChevronDown className="text-muted-foreground w-5 h-5 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="p-6 pt-2 border-t border-border/50">
                    <p className="text-muted-foreground text-sm mb-5 leading-relaxed bg-secondary/30 p-4 rounded-xl">
                      {marketAnalysis.market_summary}
                    </p>
                    <div className="space-y-4">
                      {/* Details mapped directly from old layout, refined typography */}
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">
                          Direct Competitors
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {marketAnalysis.direct_competitors.map((c) => (
                            <span key={c} className="px-3 py-1 rounded-full bg-secondary border border-border text-foreground text-xs font-medium">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">
                          Indirect Competitors
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {marketAnalysis.indirect_competitors.map((c) => (
                            <span key={c} className="px-3 py-1 rounded-full bg-secondary border border-border text-foreground text-xs font-medium">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">
                          Trends
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {marketAnalysis.industry_trends.map((t) => (
                            <span key={t} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="bg-secondary rounded-xl p-3 border border-border/50 text-center">
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">Saturation</p>
                          <p className="text-sm font-display font-medium text-foreground">
                            {marketAnalysis.market_saturation}
                          </p>
                        </div>
                        <div className="bg-secondary rounded-xl p-3 border border-border/50 text-center">
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">Demand</p>
                          <p className="text-sm font-display font-medium text-foreground">
                            {marketAnalysis.demand_score}/10
                          </p>
                        </div>
                      </div>

                      {marketAnalysis.market_factors && marketAnalysis.market_factors.length > 0 && (
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2 mt-4">
                            Market Factors
                          </p>
                          <ul className="space-y-2">
                            {marketAnalysis.market_factors.map((f, i) => (
                              <li key={i} className="text-sm text-foreground flex gap-3 items-start bg-secondary/20 p-2 rounded-lg">
                                <span className="text-primary mt-0.5 shrink-0">•</span> <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {marketAnalysis.target_demographics && marketAnalysis.target_demographics.length > 0 && (
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2 mt-4">
                            Target Demographics
                          </p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {marketAnalysis.target_demographics.map((d) => (
                              <span key={d} className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">{d}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {marketAnalysis.research_sources && marketAnalysis.research_sources.length > 0 && (
                        <div className="mt-4 p-4 bg-secondary/50 rounded-xl border border-border/50">
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">
                            Research Sources
                          </p>
                          <ul className="space-y-2">
                            {marketAnalysis.research_sources.map((source, i) => (
                              <li key={i} className="text-xs text-muted-foreground flex gap-2 items-center">
                                <FileText className="w-3.5 h-3.5 text-primary/70 shrink-0" /> {source}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-6 border-t border-border/50">
                      <AgentChat agentType="market" />
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Item>

              {/* Agent B: Risk & Vulnerability */}
              <Accordion.Item value="risk" className="glass-card overflow-hidden data-[state=open]:ring-2 data-[state=open]:ring-danger/20 transition-shadow">
                <Accordion.Header className="flex">
                  <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left bg-card/50 hover:bg-secondary/30 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-danger/10 flex items-center justify-center border border-danger/20 shadow-sm group-data-[state=open]:bg-danger group-data-[state=open]:text-white transition-colors">
                        <Shield className="w-6 h-6 text-danger group-data-[state=open]:text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-foreground text-base">
                          Risk & Vulnerability
                        </h3>
                        <p className="text-danger text-xs font-medium">Venture Operations Critic</p>
                      </div>
                    </div>
                    <ChevronDown className="text-muted-foreground w-5 h-5 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="p-6 pt-2 border-t border-border/50">
                    <div className="space-y-5">
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3">
                          Failure Risks
                        </p>
                        {riskAnalysis.failure_reasons.map((r, i) => (
                          <div key={i} className="flex gap-3 mb-3 bg-danger/10 p-3 rounded-xl border border-danger/10">
                            <AlertTriangle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                            <p className="text-foreground text-sm font-medium leading-relaxed">{r}</p>
                          </div>
                        ))}
                      </div>

                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3">
                          Scalability Issues
                        </p>
                        {riskAnalysis.scalability_issues.map((s, i) => (
                          <div key={i} className="flex gap-3 mb-2">
                            <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                            <p className="text-foreground text-sm">{s}</p>
                          </div>
                        ))}
                      </div>

                      <div className="bg-secondary rounded-xl p-5 border border-border/50">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">Weakness Analysis</p>
                        <p className="text-foreground text-sm leading-relaxed">
                          {riskAnalysis.weakness_analysis}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3 mt-2">
                          Pivot Strategies
                        </p>
                        <div className="grid gap-2">
                          {riskAnalysis.pivot_strategies.map((s, i) => (
                            <div key={i} className="flex gap-3 bg-secondary/30 p-3 rounded-lg border border-border/50">
                              <Lightbulb className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <p className="text-foreground text-sm">{s}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {riskAnalysis.key_concerns && riskAnalysis.key_concerns.length > 0 && (
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3 mt-2">
                            Key Concerns
                          </p>
                          {riskAnalysis.key_concerns.map((s, i) => (
                            <div key={i} className="flex gap-3 mb-2">
                              <AlertTriangle className="w-4 h-4 text-warning/80 shrink-0 mt-0.5" />
                              <p className="text-foreground text-sm">{s}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {riskAnalysis.execution_factors && riskAnalysis.execution_factors.length > 0 && (
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3 mt-2">
                            Execution Factors
                          </p>
                          <ul className="space-y-2">
                            {riskAnalysis.execution_factors.map((f, i) => (
                              <li key={i} className="text-sm text-foreground flex gap-3 items-start bg-secondary/20 p-2 rounded-lg">
                                <span className="text-danger mt-0.5 font-bold">•</span> <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {riskAnalysis.technology_assessment && (
                        <div className="bg-danger/5 border border-danger/10 rounded-xl p-4 mt-4">
                          <p className="text-[10px] text-danger uppercase tracking-widest font-bold mb-2">Tech & Engineering Risk</p>
                          <p className="text-foreground text-sm leading-relaxed">
                            {riskAnalysis.technology_assessment}
                          </p>
                        </div>
                      )}

                      {riskAnalysis.legal_regulatory_risks && riskAnalysis.legal_regulatory_risks.length > 0 && (
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3 mt-4">
                            Legal & Regulatory Risks
                          </p>
                          {riskAnalysis.legal_regulatory_risks.map((r, i) => (
                            <div key={i} className="flex gap-3 mb-2">
                              <Shield className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                              <p className="text-foreground text-sm">{r}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-6 border-t border-border/50">
                      <AgentChat agentType="critic" />
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Item>

              {/* Agent C: Financial Strategy */}
              <Accordion.Item value="financial" className="glass-card overflow-hidden data-[state=open]:ring-2 data-[state=open]:ring-accent/20 transition-shadow">
                <Accordion.Header className="flex">
                  <Accordion.Trigger className="w-full flex items-center justify-between p-5 text-left bg-card/50 hover:bg-secondary/30 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20 shadow-sm group-data-[state=open]:bg-accent group-data-[state=open]:text-white transition-colors">
                        <Brain className="w-6 h-6 text-accent group-data-[state=open]:text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-foreground text-base">
                          Financial Strategy
                        </h3>
                        <p className="text-accent text-xs font-medium">Principal VC Associate</p>
                      </div>
                    </div>
                    <ChevronDown className="text-muted-foreground w-5 h-5 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="p-6 pt-2 border-t border-border/50">
                    <div className="space-y-5">
                      <p className="text-muted-foreground text-sm bg-secondary/30 p-4 rounded-xl leading-relaxed">
                        {financialAnalysis.revenue_model_evaluation}
                      </p>

                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { label: "Break-even", value: financialAnalysis.break_even_complexity },
                          { label: "Funding", value: financialAnalysis.funding_requirement_level },
                          { label: "ROI Score", value: `${financialAnalysis.roi_potential_score}/10` },
                          {
                            label: "Feasibility",
                            value: `${financialAnalysis.financial_feasibility_score}/10`,
                          },
                        ].map((item) => (
                          <div key={item.label} className="bg-secondary border border-border/50 rounded-xl p-4 text-center">
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">{item.label}</p>
                            <p className="text-sm font-display font-bold text-foreground">{item.value}</p>
                          </div>
                        ))}
                      </div>

                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-2">
                          Cost Drivers
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {financialAnalysis.major_cost_drivers.map((c) => (
                            <span
                              key={c}
                              className="px-3 py-1 rounded-full bg-accent/10 text-accent font-semibold border border-accent/20 text-xs"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      {financialAnalysis.key_strengths && financialAnalysis.key_strengths.length > 0 && (
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3 mt-4">
                            Key Strengths
                          </p>
                          <ul className="space-y-2">
                            {financialAnalysis.key_strengths.map((s, i) => (
                              <li key={i} className="text-sm text-foreground flex gap-3 items-start bg-success/10 border border-success/10 p-3 rounded-lg">
                                <span className="text-success mt-0.5">•</span> <span className="font-medium">{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {financialAnalysis.revenue_projections && (
                        <div className="bg-accent/5 border border-accent/10 rounded-xl p-4 mt-2">
                          <p className="text-[10px] text-accent uppercase tracking-widest font-bold mb-2">Revenue Projections</p>
                          <p className="text-foreground text-sm leading-relaxed">
                            {financialAnalysis.revenue_projections}
                          </p>
                        </div>
                      )}

                      {financialAnalysis.strategic_opportunities && financialAnalysis.strategic_opportunities.length > 0 && (
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-3 mt-4">
                            Strategic Opportunities
                          </p>
                          <div className="grid gap-2">
                            {financialAnalysis.strategic_opportunities.map((o, i) => (
                              <div key={i} className="flex gap-3 bg-secondary/30 p-3 rounded-lg border border-border/50">
                                <Lightbulb className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                <p className="text-foreground text-sm">{o}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-6 border-t border-border/50">
                      <AgentChat agentType="financial" />
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            </Accordion.Root>
          </div>
        </div>
      </div >
      <Footer />
    </div >
  );
};

export default Dashboard;
