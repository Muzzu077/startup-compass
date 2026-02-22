import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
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
    AlertTriangle,
    Lightbulb,
    FileText,
    Loader2,
    Lock
} from "lucide-react";
import { getValidation } from "@/services/historyService";
import type { ValidationHistoryItem } from "@/types/validation";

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

const SharedReport = () => {
    const { id } = useParams<{ id: string }>();
    const [report, setReport] = useState<ValidationHistoryItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            getValidation(id)
                .then((data) => {
                    if (!data || !data.isPublic) {
                        setError("Report not found or is not public.");
                    } else {
                        setReport(data);
                    }
                })
                .catch(() => setError("Failed to load report."))
                .finally(() => setLoading(false));
        }
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Loading report...</p>
            </div>
        );
    }

    if (error || !report) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
                <Lock className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <h1 className="text-2xl font-display font-bold text-foreground mb-2">Report Unavailable</h1>
                <p className="text-muted-foreground max-w-md mx-auto mb-6">
                    {error || "This report does not exist or has not been made public by the owner."}
                </p>
                <Link to="/" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
                    Create Your Own AI Report
                </Link>
            </div>
        );
    }

    const { scores, marketAnalysis, riskAnalysis, financialAnalysis } = report.result;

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

    return (
        <div className="min-h-screen bg-background">
            <div className="w-full bg-secondary/50 border-b border-border py-4 px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-display font-bold text-lg text-foreground tracking-tight">
                        Startup Compass
                    </span>
                </div>
                <Link to="/" className="text-sm font-medium text-primary hover:underline">
                    Create Your Own
                </Link>
            </div>

            <div className="relative pt-12 pb-20">
                <div className="orb w-[400px] h-[400px] bg-cyan-glow -top-20 right-1/4 animate-pulse-glow" />
                <div className="orb w-[300px] h-[300px] bg-gold-glow bottom-1/3 -left-20 animate-pulse-glow" style={{ animationDelay: "2s" }} />

                <div className="container mx-auto px-6 relative z-10">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col mb-10 text-center"
                    >
                        <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
                            AI Startup Validation Report
                        </h1>
                        <div className="bg-secondary/50 border border-border rounded-xl p-4 md:p-6 max-w-3xl mx-auto w-full text-left">
                            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Startup Idea</p>
                            <p className="text-foreground text-sm leading-relaxed">
                                {report.result.input.idea}
                            </p>
                        </div>
                    </motion.div>

                    {/* Score cards row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                    >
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

                    {/* Agent Reports (Simplified for Shared View) */}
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
                                        Pivot Strategies
                                    </p>
                                    {riskAnalysis.pivot_strategies.map((s, i) => (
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
                                <div className="grid grid-cols-2 gap-3 mt-4">
                                    {[
                                        { label: "Break-even", value: financialAnalysis.break_even_complexity },
                                        { label: "Funding", value: financialAnalysis.funding_requirement_level },
                                    ].map((item) => (
                                        <div key={item.label} className="bg-secondary rounded-lg p-2.5">
                                            <p className="text-xs text-muted-foreground">{item.label}</p>
                                            <p className="text-sm font-medium text-foreground">{item.value}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SharedReport;
