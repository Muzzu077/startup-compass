import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, Shield, Brain, Loader2 } from "lucide-react";
import { getValidation } from "@/services/historyService";
import type { ValidationHistoryItem } from "@/types/validation";
import Navbar from "@/components/Navbar";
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
    Legend
} from "recharts";

const getScoreColor = (score: number) => {
    if (score >= 7) return "text-success";
    if (score >= 4) return "text-warning";
    return "text-danger";
};

const CompareIdeas = () => {
    const [searchParams] = useSearchParams();
    const id1 = searchParams.get("id1");
    const id2 = searchParams.get("id2");
    const navigate = useNavigate();

    const [report1, setReport1] = useState<ValidationHistoryItem | null>(null);
    const [report2, setReport2] = useState<ValidationHistoryItem | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id1 || !id2) {
            navigate("/history");
            return;
        }

        const loadComparisons = async () => {
            try {
                const [data1, data2] = await Promise.all([
                    getValidation(id1),
                    getValidation(id2),
                ]);
                if (data1) setReport1(data1);
                if (data2) setReport2(data2);
            } catch (err) {
                console.error("Failed to load for comparison", err);
            } finally {
                setLoading(false);
            }
        };
        loadComparisons();
    }, [id1, id2, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Loading specific ideas to compare...</p>
            </div>
        );
    }

    if (!report1 || !report2) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-2xl font-display font-bold text-foreground mb-4">Comparison Unavailable</h1>
                <p className="text-muted-foreground mb-6">Could not load one or both of the requested validations.</p>
                <button onClick={() => navigate("/history")} className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium">
                    Back to History
                </button>
            </div>
        );
    }

    const idea1Title = report1.ideaSummary;
    const idea2Title = report2.ideaSummary;

    const scores1 = report1.result.scores;
    const scores2 = report2.result.scores;

    const radarData = [
        { metric: "Market Demand", idea1: report1.result.marketAnalysis.demand_score, idea2: report2.result.marketAnalysis.demand_score, fullMark: 10 },
        { metric: "Differentiation", idea1: report1.result.marketAnalysis.differentiation_score, idea2: report2.result.marketAnalysis.differentiation_score, fullMark: 10 },
        { metric: "Financial Feasibility", idea1: report1.result.financialAnalysis.financial_feasibility_score, idea2: report2.result.financialAnalysis.financial_feasibility_score, fullMark: 10 },
        { metric: "ROI Potential", idea1: report1.result.financialAnalysis.roi_potential_score, idea2: report2.result.financialAnalysis.roi_potential_score, fullMark: 10 },
        { metric: "Low Risk", idea1: Math.max(0, 10 - report1.result.riskAnalysis.risk_score), idea2: Math.max(0, 10 - report2.result.riskAnalysis.risk_score), fullMark: 10 },
    ];

    const barData = [
        { name: "Market", idea1: scores1.market_score, idea2: scores2.market_score },
        { name: "Financial", idea1: scores1.financial_score, idea2: scores2.financial_score },
        { name: "Risk", idea1: scores1.risk_score, idea2: scores2.risk_score },
        { name: "Final", idea1: scores1.final_viability_score, idea2: scores2.final_viability_score },
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="relative pt-28 pb-20">
                <div className="orb w-[500px] h-[500px] bg-cyan-glow -top-20 right-0 animate-pulse-glow" />

                <div className="container mx-auto px-6 relative z-10">
                    <button
                        onClick={() => navigate("/history")}
                        className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to History
                    </button>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-10"
                    >
                        <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
                            Idea Comparison
                        </h1>
                        <p className="text-muted-foreground">Evaluating your startup concepts head-to-head.</p>
                    </motion.div>

                    {/* Titles row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {[report1, report2].map((r, i) => (
                            <div key={i} className={`glass-card p-6 border-t-4 ${i === 0 ? 'border-t-primary' : 'border-t-purple-500'}`}>
                                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Idea Option {i + 1}</p>
                                <h3 className="text-lg font-medium text-foreground truncate">{r.ideaSummary}</h3>
                            </div>
                        ))}
                    </div>

                    {/* Core Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
                            <h3 className="font-display font-semibold text-foreground mb-4">Head-to-Head Attributes</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke="hsl(var(--border))" />
                                    <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                                    <Radar name="Option 1" dataKey="idea1" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} strokeWidth={2} />
                                    <Radar name="Option 2" dataKey="idea2" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} strokeWidth={2} />
                                    <Legend wrapperStyle={{ fontSize: '12px', color: 'hsl(var(--foreground))' }} />
                                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
                            <h3 className="font-display font-semibold text-foreground mb-4">Score Breakdown</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={barData} barSize={30}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                    <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                                    <YAxis domain={[0, 10]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                                    <Legend wrapperStyle={{ fontSize: '12px', color: 'hsl(var(--foreground))' }} />
                                    <Bar name="Option 1" dataKey="idea1" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                    <Bar name="Option 2" dataKey="idea2" fill="#a855f7" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </motion.div>
                    </div>

                    {/* Detailed Side-by-Side Breakdown */}
                    <h3 className="font-display text-2xl font-bold text-foreground mt-12 mb-6">Detailed Comparison</h3>

                    <div className="space-y-8">
                        {/* Market Comparison */}
                        <div className="glass-card overflow-hidden">
                            <div className="bg-primary/5 px-6 py-4 flex items-center gap-2 border-b border-border">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                <h4 className="font-display font-semibold text-lg text-foreground">Market Edge</h4>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                                {[report1, report2].map((r, i) => (
                                    <div key={i} className="p-6">
                                        <p className={`text-2xl font-bold mb-4 ${getScoreColor(r.result.scores.market_score)}`}>{r.result.scores.market_score}</p>
                                        <p className="text-sm text-muted-foreground mb-4">{r.result.marketAnalysis.market_summary}</p>
                                        <div>
                                            <p className="text-xs uppercase tracking-wider font-semibold text-foreground mb-2">Key Trends</p>
                                            <ul className="space-y-1">
                                                {r.result.marketAnalysis.industry_trends.slice(0, 3).map((t, idx) => (
                                                    <li key={idx} className="text-xs text-muted-foreground">• {t}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Risk Comparison */}
                        <div className="glass-card overflow-hidden">
                            <div className="bg-destructive/5 px-6 py-4 flex items-center gap-2 border-b border-border">
                                <Shield className="w-5 h-5 text-destructive" />
                                <h4 className="font-display font-semibold text-lg text-foreground">Risk Exposure</h4>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                                {[report1, report2].map((r, i) => (
                                    <div key={i} className="p-6">
                                        <p className={`text-2xl font-bold mb-4 ${getScoreColor(r.result.scores.risk_score)}`}>{r.result.scores.risk_score} (Lower is safer)</p>
                                        <div>
                                            <p className="text-xs uppercase tracking-wider font-semibold text-foreground mb-2">Failure Reasons</p>
                                            <ul className="space-y-1">
                                                {r.result.riskAnalysis.failure_reasons.slice(0, 3).map((fr, idx) => (
                                                    <li key={idx} className="text-xs text-muted-foreground text-danger">• {fr}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Financial Comparison */}
                        <div className="glass-card overflow-hidden">
                            <div className="bg-accent/5 px-6 py-4 flex items-center gap-2 border-b border-border">
                                <Brain className="w-5 h-5 text-accent" />
                                <h4 className="font-display font-semibold text-lg text-foreground">Financial Requirements</h4>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                                {[report1, report2].map((r, i) => (
                                    <div key={i} className="p-6">
                                        <p className={`text-2xl font-bold mb-4 ${getScoreColor(r.result.scores.financial_score)}`}>{r.result.scores.financial_score}</p>
                                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{r.result.financialAnalysis.revenue_model_evaluation}</p>
                                        <div className="flex justify-between items-center text-sm border-t border-border pt-4">
                                            <span className="text-muted-foreground">Funding needed:</span>
                                            <span className="font-medium text-foreground">{r.result.financialAnalysis.funding_requirement_level}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompareIdeas;
