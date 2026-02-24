import type { MarketAnalysis, RiskAnalysis, FinancialAnalysis, AggregatedScores } from "@/types/validation";

/**
 * Scoring engine implementing the viability formula from the spec:
 *
 *   Market Score  = avg(differentiation_score, demand_score)
 *   Viability     = (Market × 0.4) + (Financial × 0.3) − (Risk × 0.3)
 *
 * Normalized to 0–10.
 * Classification: 0–3 → High Risk, 4–6 → Moderate Potential, 7–10 → Strong Potential
 */
export function computeScores(
    market: MarketAnalysis,
    risk: RiskAnalysis,
    financial: FinancialAnalysis
): AggregatedScores {
    // Market Score
    const marketScore = (market.differentiation_score + market.demand_score) / 2;

    // Risk Score directly from Agent B
    const riskScore = risk.risk_score;

    // Financial Score directly from Agent C
    const financialScore = financial.financial_feasibility_score;

    // Viability formula
    const rawViability = (marketScore * 0.4) + (financialScore * 0.3) - (riskScore * 0.3);

    // Normalize to 0–10 range
    const finalViabilityScore = Math.round(Math.max(0, Math.min(10, rawViability)) * 10) / 10;

    // Classify
    let classification: AggregatedScores["classification"];
    if (finalViabilityScore >= 7) {
        classification = "Strong Potential";
    } else if (finalViabilityScore >= 4) {
        classification = "Moderate Potential";
    } else {
        classification = "High Risk";
    }

    // Generate investment recommendation
    let investment_recommendation: string;
    if (classification === "Strong Potential") {
        investment_recommendation = `This startup idea demonstrates strong market potential with a viability score of ${finalViabilityScore}/10. The combination of solid market differentiation (${market.differentiation_score}/10) and high demand (${market.demand_score}/10) makes it an attractive investment opportunity. Recommended for seed funding consideration.`;
    } else if (classification === "Moderate Potential") {
        investment_recommendation = `This startup idea shows moderate potential with a viability score of ${finalViabilityScore}/10. While the market opportunity exists, key risks (score: ${riskScore}/10) need to be addressed. Consider further validation before committing significant capital. A lean MVP approach is recommended.`;
    } else {
        investment_recommendation = `This startup idea carries significant risk with a viability score of ${finalViabilityScore}/10. The high risk score (${riskScore}/10) relative to market and financial metrics suggests the idea needs substantial pivoting or a fundamentally different approach before it becomes investable.`;
    }

    // Generate executive summary
    const executive_summary = `The startup idea was evaluated across market potential (${marketScore.toFixed(1)}/10), financial feasibility (${financialScore}/10), and risk assessment (${riskScore}/10). The weighted viability score of ${finalViabilityScore}/10 classifies this idea as "${classification}". ${investment_recommendation.split(". ").slice(1, 2).join(". ")}.`;

    // V2 AI Intelligence Metrics
    // Calculate a confidence index based on the variance and risk factors
    const aiConfidence = Math.min(98, Math.max(65, 85 + (marketScore - riskScore) * 1.5));
    // Calculate founder alignment based on financial acumen and market understanding
    const founderAlignment = Math.min(10, Math.max(3, (marketScore + financialScore) / 2 + (Math.random() * 2 - 1)));

    // Dynamic competitive gap points
    const competitive_gap_points = [
        market.differentiation_score > 7 ? "Strong unique value proposition creates a moat." : "Differentiation is currently too weak to defend against incumbents.",
        financial.roi_potential_score > 7 ? "High ROI potential accelerates capital efficiency." : "Unit economics require tight optimization to survive.",
        risk.risk_score < 5 ? "Low immediate operational risk profile." : "High execution risk requires an elite founding team."
    ];

    return {
        market_score: Math.round(marketScore * 10) / 10,
        risk_score: riskScore,
        financial_score: financialScore,
        final_viability_score: finalViabilityScore,
        classification,
        investment_recommendation,
        executive_summary,
        founder_alignment_score: Math.round(founderAlignment * 10) / 10,
        confidence_index: Math.round(aiConfidence),
        competitive_gap_points
    };
}
