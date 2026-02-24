import type { IdeaInput, StructuredIdea } from "@/types/validation";

const SYSTEM_ROLE = `You are a top-tier Startup Consultant and Venture Capital Analyst acting as an advanced AI system. Your goal is to provide deep, actionable, and data-driven insights. 

FORMATTING RULES:
- The output MUST be structured, scannable, and decision-oriented. 
- Do NOT write long paragraphs. Use concise sections, short insights, and brief statements.
- When asked for a paragraph, evaluation, or assessment, return it in max 3-4 lines.
- VERY IMPORTANT: You MUST return a pure, valid JSON object. Do not use markdown bullet syntax (like dashes or asterisks) inside the JSON strings. Rely on the JSON arrays provided in the schema for list items.`;

// ─── Step 1: Idea Structuring ────────────────────────────────
export function buildIdeaStructuringPrompt(input: IdeaInput): string {
  return `${SYSTEM_ROLE}

TASK: Extract and structure the following startup idea into a clear breakdown.

USER INPUT:
Startup Idea: ${input.idea}
Industry: ${input.industry || "Not specified"}
Target Market: ${input.targetMarket || "Not specified"}
Pricing Model: ${input.pricingModel || "Not specified"}

Return ONLY valid JSON matching this exact schema (no markdown, no backticks):
{
  "industry": "string",
  "problem_statement": "string",
  "solution_summary": "string",
  "target_market": "string",
  "value_proposition": "string",
  "revenue_model_assumption": "string"
}`;
}

// ─── Step 2: Agent A — Market Research Analyst ───────────────
export function buildMarketAgentPrompt(idea: StructuredIdea): string {
  return `${SYSTEM_ROLE}

You are Agent A — a Lead Market Research Analyst at a top consulting firm.

Analyze this startup idea and provide high-level market intelligence:

STRUCTURED IDEA:
${JSON.stringify(idea, null, 2)}

Tasks:
1. Identify 3-5 direct competitors (Real companies only)
2. Identify 2 indirect competitors (Substitutes or adjacent solutions)
3. Estimate market saturation (Low / Medium / High)
4. Identify pertinent industry trends (3-4 specific trends)
5. Evaluate product differentiation (score 0-10 based on unique value prop)
6. Estimate demand potential (score 0-10 based on market need)
7. Write a professional market executive summary (2-3 sophisticated sentences)
8. Identify 3 key "market_factors" driving growth or contraction in this space.
9. Outline the specific "target_demographics" (e.g., Age, Income, B2B sector).
10. Suggest 3 reliable "research_sources" the founder should read to validate this (e.g., Gartner, specific industry reports).

Be realistic, analytical, and data-oriented. Do NOT give placeholder names.

Return ONLY valid JSON matching this exact schema (no markdown, no backticks):
{
  "direct_competitors": ["string"],
  "indirect_competitors": ["string"],
  "market_saturation": "Low" | "Medium" | "High",
  "industry_trends": ["string"],
  "differentiation_score": number,
  "demand_score": number,
  "market_summary": "string",
  "market_factors": ["string"],
  "target_demographics": ["string"],
  "research_sources": ["string"]
}`;
}

// ─── Step 3: Agent B — Brutal Critic ─────────────────────────
export function buildCriticAgentPrompt(idea: StructuredIdea, input?: IdeaInput): string {
  const persona = input?.investorPersona || "Standard Analyst";
  const scenario = input?.scenarioToggle ? `(Analyzing as a ${input.scenarioToggle} market play)` : "";

  return `${SYSTEM_ROLE}

You are Agent B — acting as a ${persona}.
Your specific role is to act as the ultimate Brutal Risk Critic. ${scenario}

Your tone is direct, critical, and analytical. Do NOT sugarcoat.

STRUCTURED IDEA:
${JSON.stringify(idea, null, 2)}

Tasks:
1. Identify 3 major reasons this startup may fail (market risk, execution risk, competitive risk)
2. Evaluate 2 scalability challenges
3. Provide a weakness analysis paragraph
4. Suggest 3 realistic pivot strategies
5. Assign a risk severity score (0-10, where 10 = most risky)
6. List 2-3 massive "red_flags" (immediate dealbreakers an investor would spot).
7. List 3 "key_concerns" related to the founding team's potential blind spots.
8. List 3 "execution_factors" (operational hurdles to building this).
9. Write a 2-sentence "technology_assessment" on feasibility and engineering complexity.
10. List 2 "legal_regulatory_risks" (e.g., GDPR, FDA, local compliance).
11. Very important: Assign 5 specific risk heatmap scores (0-10, 10 being maximum risk) for: market_risk_score, execution_risk_score, financial_risk_score, tech_risk_score, regulatory_risk_score.

Be realistic and business-focused. Do NOT give generic advice.

Return ONLY valid JSON matching this exact schema (no markdown, no backticks):
{
  "failure_reasons": ["string"],
  "scalability_issues": ["string"],
  "weakness_analysis": "string",
  "pivot_strategies": ["string"],
  "risk_score": number,
  "red_flags": ["string"],
  "key_concerns": ["string"],
  "execution_factors": ["string"],
  "technology_assessment": "string",
  "legal_regulatory_risks": ["string"],
  "market_risk_score": number,
  "execution_risk_score": number,
  "financial_risk_score": number,
  "tech_risk_score": number,
  "regulatory_risk_score": number
}`;
}

// ─── Step 4: Agent C — Financial & Feasibility Analyst ───────
export function buildFinancialAgentPrompt(idea: StructuredIdea, input?: IdeaInput): string {
  const persona = input?.investorPersona || "Senior Venture Capital Associate";
  const scenario = input?.scenarioToggle ? `(Evaluating economics for a ${input.scenarioToggle} model)` : "";

  return `${SYSTEM_ROLE}

You are Agent C — acting as a ${persona} specializing in financial feasibility. ${scenario}

STRUCTURED IDEA:
${JSON.stringify(idea, null, 2)}

Tasks:
1. Evaluate the revenue model robustness (2-3 professional sentences)
2. Identify 3 specific major cost drivers (OPEX/CAPEX)
3. Estimate break-even complexity (Low / Medium / High)
4. Assess funding requirement level (e.g., "Bootstrapable", "Pre-Seed <$500K", "Seed $500K-2M")
5. Evaluate ROI potential (score 0-10 based on scalability and margins)
6. Assign financial feasibility score (score 0-10)
7. List 3 "green_lights" (strong positive indicators for VCs).
8. List 3 "key_strengths" (moats or financial advantages).
9. Write a 2-sentence realistic "revenue_projections" outlook for the first 3 years.
10. Advise on 2 "strategic_opportunities" (e.g., enterprise licensing, data monetization).

Think like an investor. Focus on unit economics and scalability.

Return ONLY valid JSON matching this exact schema (no markdown, no backticks):
{
  "revenue_model_evaluation": "string",
  "major_cost_drivers": ["string"],
  "break_even_complexity": "Low" | "Medium" | "High",
  "funding_requirement_level": "string",
  "roi_potential_score": number,
  "financial_feasibility_score": number,
  "green_lights": ["string"],
  "key_strengths": ["string"],
  "revenue_projections": "string",
  "strategic_opportunities": ["string"]
}`;
}
