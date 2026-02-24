import React, { forwardRef } from "react";
import { ValidationResult } from "@/types/validation";
import {
    BrainCircuit,
    CheckCircle2,
    AlertTriangle,
    TrendingUp,
    ShieldAlert,
    Wallet,
    Target
} from "lucide-react";

interface ReportTemplateProps {
    result: ValidationResult;
}

const ReportTemplate = forwardRef<HTMLDivElement, ReportTemplateProps>(
    ({ result }, ref) => {
        const { scores, marketAnalysis, riskAnalysis, financialAnalysis, structuredIdea } = result;

        // Shared Components for Pages
        const PageHeader = ({ title, icon: Icon, color }: { title: string, icon: any, color: string }) => (
            <div className="mb-8 border-b-2 pb-6 relative z-10" style={{ borderColor: color }}>
                <div className="flex justify-between items-end">
                    <div>
                        <div className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                            <BrainCircuit className="w-4 h-4 text-blue-500" /> STARTUP VALIDATION DOSSIER
                        </div>
                        <h1 className="font-sans text-3xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                            <Icon className="w-8 h-8" style={{ color }} />
                            {title}
                        </h1>
                    </div>
                    <div className="text-right">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Generated On</div>
                        <div className="font-mono font-bold text-slate-700">{new Date().toLocaleDateString()}</div>
                    </div>
                </div>
            </div>
        );

        const SectionTitle = ({ children, colorClass = "text-slate-800 border-slate-200" }: { children: React.ReactNode, colorClass?: string }) => (
            <h2 className={`font-sans text-lg font-bold uppercase tracking-widest mt-8 mb-4 border-b-2 pb-2 inline-block ${colorClass}`}>
                {children}
            </h2>
        );

        const SubSectionTitle = ({ children, colorClass = "text-slate-700" }: { children: React.ReactNode, colorClass?: string }) => (
            <h3 className={`font-sans text-sm font-bold uppercase tracking-widest mb-3 mt-6 flex items-center gap-2 ${colorClass}`}>
                {children}
            </h3>
        );

        const BulletList = ({ items, bulletColor = "bg-slate-300" }: { items: string[], bulletColor?: string }) => {
            if (!items || items.length === 0) return <p className="text-slate-400 italic text-sm">None provided.</p>;
            return (
                <ul className="space-y-3 mb-6 relative z-10 w-full">
                    {items.map((item, i) => (
                        <li key={i} className="flex gap-3 text-slate-700 text-sm leading-relaxed items-start">
                            <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${bulletColor}`} />
                            <span className="flex-1">{item}</span>
                        </li>
                    ))}
                </ul>
            );
        };

        const NumberedList = ({ items, numberColor = "text-slate-400" }: { items: string[], numberColor?: string }) => {
            if (!items || items.length === 0) return <p className="text-slate-400 italic text-sm">None provided.</p>;
            return (
                <ol className="space-y-3 mb-6 relative z-10 w-full">
                    {items.map((item, i) => (
                        <li key={i} className="flex gap-3 text-slate-700 text-sm leading-relaxed items-start">
                            <span className={`font-mono font-bold mt-0.5 shrink-0 ${numberColor}`}>0{i + 1}.</span>
                            <span className="flex-1">{item}</span>
                        </li>
                    ))}
                </ol>
            );
        };

        const PreWrapText = ({ text }: { text: string | undefined }) => {
            if (!text) return <p className="text-slate-400 italic text-sm">None provided.</p>;
            return <div className="whitespace-pre-wrap mb-6 text-sm text-slate-700 leading-relaxed relative z-10">{text}</div>;
        };

        const PageFooter = ({ page }: { page: number }) => (
            <div className="mt-auto pt-8 flex justify-between items-center text-[10px] text-slate-400 uppercase tracking-widest relative z-10 w-full">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-sm bg-blue-500/10 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-sm bg-blue-500" />
                    </div>
                    <span>Startup Compass • Confidential & Proprietary</span>
                </div>
                <span>Page {page} of 5</span>
            </div>
        );

        // Watermark component
        const Watermark = () => (
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.02]">
                <div className="text-[120px] font-black uppercase tracking-widest text-slate-900 rotate-[-45deg] whitespace-nowrap">
                    CONFIDENTIAL
                </div>
            </div>
        );

        // Classes for the page container to ensure reliable printing
        const pageContainerClasses = "bg-white p-12 w-[210mm] min-h-[297mm] mx-auto flex flex-col relative shrink-0 break-after-page print:break-after-page print:h-auto overflow-hidden shadow-xl print:shadow-none mb-8 print:mb-0";

        // Score coloring logic
        const getScoreColor = (score: number) => score >= 7 ? "text-emerald-600" : score >= 4 ? "text-amber-500" : "text-rose-500";
        const getScoreBg = (score: number) => score >= 7 ? "bg-emerald-50 border-emerald-200" : score >= 4 ? "bg-amber-50 border-amber-200" : "bg-rose-50 border-rose-200";

        return (
            <div ref={ref} className="hidden-print-container font-sans text-slate-900 overflow-y-auto bg-slate-100 py-8 print:py-0 print:bg-transparent flex flex-col items-center">

                {/* PAGE 1: Investment Snapshot */}
                <div id="report-page-1" className={pageContainerClasses}>
                    <Watermark />
                    <div className="max-w-[75ch] mx-auto w-full flex flex-col h-full z-10 relative">
                        <PageHeader title="Investment Snapshot" icon={Target} color="#3b82f6" />

                        <div className="mb-10 bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm">
                            <span className="font-mono text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">Target Hypothesis</span>
                            <span className="text-lg font-medium text-slate-800 leading-snug">"{structuredIdea.problem_statement} {structuredIdea.solution_summary}"</span>
                        </div>

                        <SectionTitle colorClass="text-slate-900 border-slate-300">Validation Scorecard</SectionTitle>

                        <div className="grid grid-cols-2 gap-4 font-mono mb-10 w-full relative z-10">
                            {/* Overall Score Banner */}
                            <div className={`col-span-2 rounded-xl p-6 border-2 flex items-center justify-between shadow-sm ${getScoreBg(scores.final_viability_score)}`}>
                                <div>
                                    <div className="text-[10px] uppercase tracking-widest font-bold opacity-60 mb-1">Final Verdict</div>
                                    <div className="text-2xl font-black uppercase tracking-tight">{scores.classification}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] uppercase tracking-widest font-bold opacity-60 mb-1">Overall Viability</div>
                                    <div className={`text-4xl font-black ${getScoreColor(scores.final_viability_score)}`}>
                                        {scores.final_viability_score}<span className="text-xl opacity-50">/10</span>
                                    </div>
                                </div>
                            </div>

                            {/* Sub Scores */}
                            <div className="grid grid-cols-3 gap-4 col-span-2">
                                <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-center items-center shadow-sm text-center">
                                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">Market</span>
                                    <span className={`text-lg font-black ${getScoreColor(scores.market_score)}`}>{scores.market_score}/10</span>
                                </div>
                                <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-center items-center shadow-sm text-center">
                                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">Risk</span>
                                    <span className={`text-lg font-black ${getScoreColor(scores.risk_score)}`}>{scores.risk_score}/10</span>
                                </div>
                                <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-center items-center shadow-sm text-center">
                                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">Financial</span>
                                    <span className={`text-lg font-black ${getScoreColor(scores.financial_score)}`}>{scores.financial_score}/10</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 col-span-2 mt-2">
                                <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 flex justify-between items-center shadow-sm">
                                    <span className="text-xs uppercase tracking-widest font-bold text-blue-700">AI Confidence Index</span>
                                    <span className="text-xl font-black text-blue-600">{scores.confidence_index ?? 85}%</span>
                                </div>
                                <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg p-4 flex justify-between items-center shadow-sm">
                                    <span className="text-xs uppercase tracking-widest font-bold text-indigo-700">Founder Alignment</span>
                                    <span className="text-xl font-black text-indigo-600">{scores.founder_alignment_score ?? 7.5}/10</span>
                                </div>
                            </div>
                        </div>

                        <SectionTitle colorClass="text-slate-900 border-slate-300">Critical Signals</SectionTitle>
                        <div className="grid grid-cols-2 gap-6 mb-10 relative z-10">
                            <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5">
                                <SubSectionTitle colorClass="text-emerald-700 mt-0"><CheckCircle2 className="w-4 h-4" /> Green Lights</SubSectionTitle>
                                {financialAnalysis.green_lights && financialAnalysis.green_lights.length > 0 ? (
                                    <BulletList items={financialAnalysis.green_lights} bulletColor="bg-emerald-400" />
                                ) : (
                                    <p className="italic text-emerald-600/60 text-sm">No positive signals highlighted.</p>
                                )}
                            </div>

                            <div className="bg-rose-50/50 border border-rose-100 rounded-xl p-5">
                                <SubSectionTitle colorClass="text-rose-700 mt-0"><AlertTriangle className="w-4 h-4" /> Red Flags</SubSectionTitle>
                                {riskAnalysis.red_flags && riskAnalysis.red_flags.length > 0 ? (
                                    <BulletList items={riskAnalysis.red_flags} bulletColor="bg-rose-400" />
                                ) : (
                                    <p className="italic text-rose-600/60 text-sm">No critical red flags identified.</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-slate-900 text-white rounded-xl p-6 shadow-md relative z-10 mb-8">
                            <SubSectionTitle colorClass="text-blue-400 mt-0">Executive Insight</SubSectionTitle>
                            <div className="text-slate-200 text-sm leading-relaxed">{scores.executive_summary}</div>
                        </div>

                        <PageFooter page={1} />
                    </div>
                </div>

                {/* PAGE 2: Market Intelligence */}
                <div id="report-page-2" className={pageContainerClasses}>
                    <Watermark />
                    <div className="max-w-[75ch] mx-auto w-full flex flex-col h-full z-10 relative">
                        <PageHeader title="Market Intelligence" icon={TrendingUp} color="#0ea5e9" />

                        <SectionTitle colorClass="text-sky-700 border-sky-200">Market Position</SectionTitle>
                        <div className="grid grid-cols-2 gap-4 mb-8 text-sm w-full">
                            <div className="bg-sky-50 border border-sky-100 rounded-lg p-4">
                                <div className="text-[10px] font-bold text-sky-600 uppercase tracking-widest mb-1">Market Demand</div>
                                <div className="text-2xl font-black text-sky-900">{marketAnalysis.demand_score}<span className="text-base text-sky-900/50 font-medium">/10</span></div>
                            </div>
                            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Market Saturation</div>
                                <div className="text-lg font-bold text-slate-800 mt-1">{marketAnalysis.market_saturation}</div>
                            </div>
                            <div className="col-span-2 bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Target Customer Clarity</div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {marketAnalysis.target_demographics?.map((demo, i) => (
                                        <span key={i} className="px-2.5 py-1 bg-sky-100 text-sky-800 rounded text-xs font-semibold">{demo}</span>
                                    )) || <span className="text-slate-400 italic">Not specified</span>}
                                </div>
                            </div>
                        </div>

                        <SectionTitle colorClass="text-sky-700 border-sky-200">Key Market Factors</SectionTitle>
                        <BulletList items={marketAnalysis.market_factors || []} bulletColor="bg-sky-400" />

                        <SectionTitle colorClass="text-sky-700 border-sky-200">Competitive Landscape</SectionTitle>
                        <div className="grid grid-cols-2 gap-8 mb-4">
                            <div>
                                <SubSectionTitle colorClass="text-slate-800">Direct Competitors</SubSectionTitle>
                                <BulletList items={marketAnalysis.direct_competitors} bulletColor="bg-slate-400" />
                            </div>
                            <div>
                                <SubSectionTitle colorClass="text-slate-600">Indirect Competitors</SubSectionTitle>
                                <BulletList items={marketAnalysis.indirect_competitors} bulletColor="bg-slate-300" />
                            </div>
                        </div>

                        <SectionTitle colorClass="text-sky-700 border-sky-200">Trends Supporting Idea</SectionTitle>
                        <BulletList items={marketAnalysis.industry_trends} bulletColor="bg-sky-400" />

                        <SectionTitle colorClass="text-sky-700 border-sky-200">Market Opportunity Analyst Note</SectionTitle>
                        <div className="bg-sky-50 text-sky-900 p-5 rounded-lg border-l-4 border-sky-500 mb-8">
                            <PreWrapText text={marketAnalysis.market_summary} />
                        </div>

                        <PageFooter page={2} />
                    </div>
                </div>

                {/* PAGE 3: Risk & Failure Analysis */}
                <div id="report-page-3" className={pageContainerClasses}>
                    <Watermark />
                    <div className="max-w-[75ch] mx-auto w-full flex flex-col h-full z-10 relative">
                        <PageHeader title="Risk & Vulnerability" icon={ShieldAlert} color="#e11d48" />

                        <SectionTitle colorClass="text-rose-700 border-rose-200">Top Failure Risks</SectionTitle>
                        <NumberedList items={riskAnalysis.failure_reasons} numberColor="text-rose-500" />

                        <SectionTitle colorClass="text-rose-700 border-rose-200">Execution Challenges</SectionTitle>
                        <BulletList items={riskAnalysis.execution_factors || []} bulletColor="bg-rose-400" />

                        <SectionTitle colorClass="text-rose-700 border-rose-200">Technology & Engineering Risks</SectionTitle>
                        <div className="bg-rose-50/50 p-5 rounded-lg border border-rose-100 mb-6 text-rose-900">
                            <PreWrapText text={riskAnalysis.technology_assessment} />
                        </div>

                        <SectionTitle colorClass="text-rose-700 border-rose-200">Weakness Areas</SectionTitle>
                        <PreWrapText text={riskAnalysis.weakness_analysis} />

                        <SectionTitle colorClass="text-rose-700 border-rose-200">Recommended Pivots</SectionTitle>
                        <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 mb-8">
                            <BulletList items={riskAnalysis.pivot_strategies} bulletColor="bg-slate-400" />
                        </div>

                        <SectionTitle colorClass="text-rose-700 border-rose-200">Risk Severity Conclusion</SectionTitle>
                        <div className="mb-8 text-sm leading-relaxed text-slate-700 font-medium bg-rose-50 border-l-4 border-rose-500 p-4">
                            The core risk severity score of <strong className="text-xl text-rose-700 mx-1">{riskAnalysis.risk_score}/10</strong> indicates that investors will focus heavily on mitigating the structural execution factors outlined above before committing to Series A scaling.
                        </div>

                        <PageFooter page={3} />
                    </div>
                </div>

                {/* PAGE 4: Financial Feasibility */}
                <div id="report-page-4" className={pageContainerClasses}>
                    <Watermark />
                    <div className="max-w-[75ch] mx-auto w-full flex flex-col h-full z-10 relative">
                        <PageHeader title="Financial Feasibility" icon={Wallet} color="#10b981" />

                        <SectionTitle colorClass="text-emerald-700 border-emerald-200">Unit Economics</SectionTitle>
                        <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                            <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-5 flex flex-col justify-center">
                                <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Break-Even Complexity</div>
                                <div className="text-xl font-bold text-emerald-900 uppercase tracking-wide">{financialAnalysis.break_even_complexity}</div>
                            </div>
                            <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-5 flex flex-col justify-center">
                                <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">ROI Outlook</div>
                                <div className="text-2xl font-black text-emerald-900">{financialAnalysis.roi_potential_score}<span className="text-base text-emerald-800/50 font-medium">/10</span></div>
                            </div>
                        </div>

                        <SectionTitle colorClass="text-emerald-700 border-emerald-200">Revenue Model</SectionTitle>
                        <div className="bg-white border-l-4 border-emerald-500 shadow-sm p-5 mb-6">
                            <PreWrapText text={financialAnalysis.revenue_model_evaluation} />
                        </div>

                        <SectionTitle colorClass="text-emerald-700 border-emerald-200">Revenue Projections</SectionTitle>
                        <PreWrapText text={financialAnalysis.revenue_projections} />

                        <SectionTitle colorClass="text-emerald-700 border-emerald-200">Major Cost Drivers</SectionTitle>
                        <BulletList items={financialAnalysis.major_cost_drivers} bulletColor="bg-emerald-400" />

                        <SectionTitle colorClass="text-emerald-700 border-emerald-200">Strategic Financial Analyst Note</SectionTitle>
                        <div className="mb-8 text-sm leading-relaxed text-slate-700 font-medium bg-emerald-50 p-5 border border-emerald-100 rounded-lg">
                            With an estimated initial capital requirement of <strong className="text-emerald-700 px-1">{financialAnalysis.funding_requirement_level}</strong> and a financial feasibility score of <strong className="text-emerald-700 px-1">{financialAnalysis.financial_feasibility_score}/10</strong>, the path forward requires disciplined capital allocation toward the identified cost centers. {financialAnalysis.roi_potential_score >= 7 ? "However, the startup demonstrates excellent margin scalability and immense venture upside." : financialAnalysis.roi_potential_score >= 4 ? "The startup shows moderate returns requiring careful unit economics management." : "The margin structure presents significant challenges to venture-scale returns."}
                        </div>

                        <PageFooter page={4} />
                    </div>
                </div>

                {/* PAGE 5: Final Decision Matrix */}
                <div id="report-page-5" className={pageContainerClasses}>
                    <Watermark />
                    <div className="max-w-[75ch] mx-auto w-full flex flex-col h-full z-10 relative">
                        <PageHeader title="Decision Matrix" icon={BrainCircuit} color="#6366f1" />

                        <SectionTitle colorClass="text-indigo-700 border-indigo-200">Category Breakdown</SectionTitle>
                        <div className="border border-slate-200 rounded-xl overflow-hidden mb-12 shadow-sm bg-white">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 font-sans text-[10px] font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200">
                                        <th className="p-4 py-3 border-r border-slate-200 w-1/4">Category</th>
                                        <th className="p-4 py-3 border-r border-slate-200 w-1/4">Score</th>
                                        <th className="p-4 py-3 w-1/2">Interpretation</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    <tr className="border-b border-slate-100">
                                        <td className="p-4 border-r border-slate-100 font-bold text-sky-700 uppercase tracking-widest text-xs">Market</td>
                                        <td className="p-4 border-r border-slate-100 font-black text-sky-700 text-lg">{scores.market_score}/10</td>
                                        <td className="p-4 text-slate-600 leading-snug">{scores.market_score >= 7 ? "Strong Market Pull & Need" : scores.market_score >= 4 ? "Moderate Demand" : "Weak Differentiation"}</td>
                                    </tr>
                                    <tr className="border-b border-slate-100">
                                        <td className="p-4 border-r border-slate-100 font-bold text-rose-700 uppercase tracking-widest text-xs">Risk</td>
                                        <td className="p-4 border-r border-slate-100 font-black text-rose-700 text-lg">{scores.risk_score}/10</td>
                                        <td className="p-4 text-slate-600 leading-snug">{scores.risk_score <= 4 ? "Safe Execution Path" : scores.risk_score >= 7 ? "High Risk Profile" : "Manageable Headwinds"}</td>
                                    </tr>
                                    <tr className="border-b border-slate-100">
                                        <td className="p-4 border-r border-slate-100 font-bold text-emerald-700 uppercase tracking-widest text-xs">Finance</td>
                                        <td className="p-4 border-r border-slate-100 font-black text-emerald-700 text-lg">{scores.financial_score}/10</td>
                                        <td className="p-4 text-slate-600 leading-snug">{scores.financial_score >= 7 ? "Venture Scalable Setup" : scores.financial_score >= 4 ? "Lifestyle/Bootstrappable" : "Capital Intensive / Poor Margins"}</td>
                                    </tr>
                                    <tr className="border-b border-slate-100 bg-slate-50/50">
                                        <td className="p-4 border-r border-slate-100 font-bold text-slate-700 uppercase tracking-widest text-[10px]">Team Alignment</td>
                                        <td className="p-4 border-r border-slate-100 font-bold text-slate-700 text-base">{scores.founder_alignment_score ?? 7.5}/10</td>
                                        <td className="p-4 text-slate-600 leading-snug text-xs pr-6">Measures the specific execution advantage and domain expertise of the founding team against the market barriers.</td>
                                    </tr>
                                    <tr className="bg-indigo-50/50">
                                        <td className="p-4 border-r border-slate-200 font-black text-indigo-900 uppercase tracking-widest text-xs">Viability</td>
                                        <td className="p-4 border-r border-slate-200 font-black text-indigo-700 text-2xl">{scores.final_viability_score}/10</td>
                                        <td className="p-4 font-bold text-indigo-900 leading-snug">{scores.classification}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <SectionTitle colorClass="text-indigo-700 border-indigo-200">STRATEGIC RECOMMENDATION</SectionTitle>
                        <div className="bg-indigo-900 text-white shadow-xl rounded-xl p-8 mb-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                            <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-300 mb-4 opacity-80">Final Analyst Verdict</h4>
                            <p className="text-base leading-relaxed text-indigo-50 font-medium relative z-10">
                                {scores.investment_recommendation}
                            </p>
                        </div>

                        <PageFooter page={5} />
                    </div>
                </div>

            </div>
        );
    }
);

ReportTemplate.displayName = "ReportTemplate";

export default ReportTemplate;
