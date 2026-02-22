import React, { forwardRef } from "react";
import { ValidationResult } from "@/types/validation";

interface ReportTemplateProps {
    result: ValidationResult;
}

const ReportTemplate = forwardRef<HTMLDivElement, ReportTemplateProps>(
    ({ result }, ref) => {
        const { scores, marketAnalysis, riskAnalysis, financialAnalysis, structuredIdea } = result;

        const PageHeader = ({ title }: { title: string }) => (
            <div className="mb-10 border-b border-slate-300 pb-4">
                <div className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                    STARTUP VALIDATION REPORT • {new Date().toLocaleDateString()}
                </div>
                <h1 className="font-mono text-2xl font-bold text-slate-900 uppercase">
                    {title}
                </h1>
            </div>
        );

        const SectionTitle = ({ children }: { children: React.ReactNode }) => (
            <h2 className="font-mono text-lg font-bold text-slate-800 uppercase tracking-wide mt-8 mb-4 border-b border-slate-200 pb-1">
                {children}
            </h2>
        );

        const SubSectionTitle = ({ children }: { children: React.ReactNode }) => (
            <h3 className="font-mono text-sm font-bold text-slate-700 uppercase tracking-wide mb-2 mt-6">
                {children}
            </h3>
        );

        const BulletList = ({ items }: { items: string[] }) => {
            if (!items || items.length === 0) return <p className="text-slate-500 italic">None provided</p>;
            return (
                <ul className="list-disc pl-5 space-y-2 mb-4">
                    {items.map((item, i) => (
                        <li key={i} className="pl-1">{item}</li>
                    ))}
                </ul>
            );
        };

        const NumberedList = ({ items }: { items: string[] }) => {
            if (!items || items.length === 0) return <p className="text-slate-500 italic">None provided</p>;
            return (
                <ol className="list-decimal pl-5 space-y-2 mb-4">
                    {items.map((item, i) => (
                        <li key={i} className="pl-1">{item}</li>
                    ))}
                </ol>
            );
        };

        const PreWrapText = ({ text }: { text: string | undefined }) => {
            if (!text) return <p className="text-slate-500 italic">None provided</p>;
            return <div className="whitespace-pre-wrap mb-4">{text}</div>;
        };

        return (
            <div ref={ref} className="hidden-print-container font-serif text-slate-900 text-[13px] leading-relaxed">

                {/* PAGE 1: Investment Snapshot */}
                <div id="report-page-1" className="bg-white p-16 w-[210mm] h-[297mm] mx-auto flex flex-col relative shrink-0">
                    <div className="max-w-[75ch] mx-auto w-full">
                        <PageHeader title="Investment Snapshot" />

                        <div className="mb-8">
                            <span className="font-mono font-bold uppercase text-slate-600">Startup Idea: </span>
                            <span className="italic">{structuredIdea.problem_statement} {structuredIdea.solution_summary}</span>
                        </div>

                        <SectionTitle>Validation Scorecard</SectionTitle>
                        <div className="grid grid-cols-2 gap-y-4 font-mono mb-8">
                            <div className="flex justify-between border-b border-slate-100 pb-1"><span>Overall Viability Score:</span> <strong>{scores.final_viability_score}/10</strong></div>
                            <div className="flex justify-between border-b border-slate-100 pb-1 pl-4"><span>Market Score:</span> <strong>{scores.market_score}/10</strong></div>
                            <div className="flex justify-between border-b border-slate-100 pb-1"><span>Risk Score:</span> <strong>{scores.risk_score}/10</strong></div>
                            <div className="flex justify-between border-b border-slate-100 pb-1 pl-4"><span>Financial Score:</span> <strong>{scores.financial_score}/10</strong></div>
                        </div>

                        <SectionTitle>Immediate Signals</SectionTitle>
                        <div className="mb-6">
                            <SubSectionTitle>Green Lights</SubSectionTitle>
                            {financialAnalysis.green_lights && financialAnalysis.green_lights.length > 0 ? (
                                <BulletList items={financialAnalysis.green_lights} />
                            ) : (
                                <p className="italic text-slate-500">No positive signals highlighted.</p>
                            )}
                        </div>

                        <div className="mb-8">
                            <SubSectionTitle>Red Flags</SubSectionTitle>
                            {riskAnalysis.red_flags && riskAnalysis.red_flags.length > 0 ? (
                                <BulletList items={riskAnalysis.red_flags} />
                            ) : (
                                <p className="italic text-slate-500">No critical red flags identified.</p>
                            )}
                        </div>

                        <SectionTitle>Final Verdict</SectionTitle>
                        <div className="mb-4">
                            <span className="font-mono font-bold uppercase text-slate-600">Classification: </span>
                            <strong>{scores.classification}</strong>
                        </div>

                        <SubSectionTitle>Executive Insight</SubSectionTitle>
                        <PreWrapText text={scores.executive_summary} />
                    </div>
                </div>

                {/* PAGE 2: Market Intelligence */}
                <div id="report-page-2" className="bg-white p-16 w-[210mm] h-[297mm] mx-auto flex flex-col relative shrink-0">
                    <div className="max-w-[75ch] mx-auto w-full">
                        <PageHeader title="Market Intelligence (Agent A)" />

                        <SectionTitle>Market Position</SectionTitle>
                        <div className="grid grid-cols-2 gap-4 mb-6 font-mono text-sm">
                            <div><strong>Market Demand:</strong> {marketAnalysis.demand_score}/10</div>
                            <div><strong>Market Saturation:</strong> {marketAnalysis.market_saturation}</div>
                            <div className="col-span-2">
                                <strong>Target Customer Clarity:</strong>{" "}
                                {marketAnalysis.target_demographics?.join(", ") || "Not specified"}
                            </div>
                        </div>

                        <SectionTitle>Key Market Factors</SectionTitle>
                        <BulletList items={marketAnalysis.market_factors || []} />

                        <SectionTitle>Competitors</SectionTitle>
                        <SubSectionTitle>Direct Competitors</SubSectionTitle>
                        <BulletList items={marketAnalysis.direct_competitors} />

                        <SubSectionTitle>Indirect Competitors</SubSectionTitle>
                        <BulletList items={marketAnalysis.indirect_competitors} />

                        <SectionTitle>Trends Supporting Idea</SectionTitle>
                        <BulletList items={marketAnalysis.industry_trends} />

                        <SectionTitle>Market Opportunity Explanation</SectionTitle>
                        <PreWrapText text={marketAnalysis.market_summary} />
                    </div>
                </div>

                {/* PAGE 3: Risk & Failure Analysis */}
                <div id="report-page-3" className="bg-white p-16 w-[210mm] h-[297mm] mx-auto flex flex-col relative shrink-0">
                    <div className="max-w-[75ch] mx-auto w-full">
                        <PageHeader title="Risk & Failure Analysis (Agent B)" />

                        <SectionTitle>Top Failure Risks</SectionTitle>
                        <NumberedList items={riskAnalysis.failure_reasons} />

                        <SectionTitle>Execution Challenges</SectionTitle>
                        <BulletList items={riskAnalysis.execution_factors || []} />

                        <SectionTitle>Technology Risks</SectionTitle>
                        <PreWrapText text={riskAnalysis.technology_assessment} />

                        <SectionTitle>Weakness Areas</SectionTitle>
                        <PreWrapText text={riskAnalysis.weakness_analysis} />

                        <SectionTitle>Recommended Pivots</SectionTitle>
                        <BulletList items={riskAnalysis.pivot_strategies} />

                        <SectionTitle>Risk Severity Explanation</SectionTitle>
                        <div className="mb-4 text-justify">
                            Because the core risk score is <strong>{riskAnalysis.risk_score}/10</strong>, investors will focus heavily on mitigating the above execution and technology factors prior to Series A scaling.
                        </div>
                    </div>
                </div>

                {/* PAGE 4: Financial Feasibility */}
                <div id="report-page-4" className="bg-white p-16 w-[210mm] h-[297mm] mx-auto flex flex-col relative shrink-0">
                    <div className="max-w-[75ch] mx-auto w-full">
                        <PageHeader title="Financial Feasibility (Agent C)" />

                        <SectionTitle>Revenue Model Evaluation</SectionTitle>
                        <PreWrapText text={financialAnalysis.revenue_model_evaluation} />

                        <SectionTitle>Revenue Projections</SectionTitle>
                        <PreWrapText text={financialAnalysis.revenue_projections} />

                        <SectionTitle>Major Cost Drivers</SectionTitle>
                        <BulletList items={financialAnalysis.major_cost_drivers} />

                        <SectionTitle>Break-Even Complexity</SectionTitle>
                        <div className="font-mono font-bold text-lg mb-6">{financialAnalysis.break_even_complexity}</div>

                        <SectionTitle>ROI Outlook</SectionTitle>
                        <div className="mb-4 text-justify">
                            Given the ROI potential score of <strong>{financialAnalysis.roi_potential_score}/10</strong>, {financialAnalysis.roi_potential_score >= 7 ? "the startup demonstrates excellent margin scalability and upside." : financialAnalysis.roi_potential_score >= 4 ? "the startup shows moderate returns requiring careful unit economics management." : "the margin structure presents significant challenges to venture-scale returns."}
                        </div>

                        <SectionTitle>Financial Sustainability Explanation</SectionTitle>
                        <div className="mb-4 text-justify">
                            With a funding requirement of <strong>{financialAnalysis.funding_requirement_level}</strong> and a financial feasibility score of <strong>{financialAnalysis.financial_feasibility_score}/10</strong>, the path forward requires disciplined capital allocation toward the identified cost drivers.
                        </div>

                    </div>
                </div>

                {/* PAGE 5: Final Decision Matrix */}
                <div id="report-page-5" className="bg-white p-16 w-[210mm] h-[297mm] mx-auto flex flex-col relative shrink-0">
                    <div className="max-w-[75ch] mx-auto w-full">
                        <PageHeader title="Final Decision Matrix" />

                        <SectionTitle>Category Breakdown</SectionTitle>
                        <div className="border border-slate-300 rounded-lg overflow-hidden mb-12">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-100 font-mono text-xs uppercase tracking-wider text-slate-600 border-b border-slate-300">
                                        <th className="p-4 border-r border-slate-300 w-1/4">Category</th>
                                        <th className="p-4 border-r border-slate-300 w-1/4">Score</th>
                                        <th className="p-4 w-1/2">Interpretation</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    <tr className="border-b border-slate-200">
                                        <td className="p-4 border-r border-slate-200 font-mono font-bold">Market</td>
                                        <td className="p-4 border-r border-slate-200">{scores.market_score}/10</td>
                                        <td className="p-4 text-slate-600">{scores.market_score >= 7 ? "Strong Market Pull" : scores.market_score >= 4 ? "Moderate Demand" : "Weak Differentiation"}</td>
                                    </tr>
                                    <tr className="border-b border-slate-200">
                                        <td className="p-4 border-r border-slate-200 font-mono font-bold">Risk</td>
                                        <td className="p-4 border-r border-slate-200">{scores.risk_score}/10</td>
                                        <td className="p-4 text-slate-600">{scores.risk_score >= 7 ? "High Risk Profile" : scores.risk_score >= 4 ? "Manageable Headwinds" : "Safe Execution Path"}</td>
                                    </tr>
                                    <tr className="border-b border-slate-200">
                                        <td className="p-4 border-r border-slate-200 font-mono font-bold">Finance</td>
                                        <td className="p-4 border-r border-slate-200">{scores.financial_score}/10</td>
                                        <td className="p-4 text-slate-600">{scores.financial_score >= 7 ? "Venture Scalable" : scores.financial_score >= 4 ? "Lifestyle/Bootstrappable" : "Capital Intensive / Poor Margins"}</td>
                                    </tr>
                                    <tr className="bg-slate-50">
                                        <td className="p-4 border-r border-slate-200 font-mono font-bold uppercase">Final Viability</td>
                                        <td className="p-4 border-r border-slate-200 font-bold text-lg">{scores.final_viability_score}/10</td>
                                        <td className="p-4 font-bold">{scores.classification}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <SectionTitle>FINAL RECOMMENDATION</SectionTitle>
                        <div className="bg-slate-50 border-l-4 border-slate-900 p-6 italic text-[15px] leading-relaxed text-slate-800 text-justify">
                            {scores.investment_recommendation}
                        </div>
                    </div>
                </div>

            </div>
        );
    }
);

ReportTemplate.displayName = "ReportTemplate";

export default ReportTemplate;
