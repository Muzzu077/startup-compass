export interface IdeaInput {
  idea: string;
  targetMarket: string;
  industry: string;
  pricingModel: string;
  geographicFocus?: string;
  // V2 Strategic Toggles
  founderBackground?: string;
  scenarioToggle?: "B2B" | "B2C" | "B2B2C" | "D2C" | "Marketplace";
  investorPersona?: "Conservative VC" | "Aggressive Angel" | "Bootstrap Mentor" | "Standard";
}

// ─── Step 1: Idea Structuring ────────────────────────────────
export interface StructuredIdea {
  industry: string;
  problem_statement: string;
  solution_summary: string;
  target_market: string;
  value_proposition: string;
  revenue_model_assumption: string;
}

// ─── Agent A: Market Research ────────────────────────────────
export interface MarketAnalysis {
  direct_competitors: string[];
  indirect_competitors: string[];
  market_saturation: "Low" | "Medium" | "High";
  industry_trends: string[];
  differentiation_score: number;
  demand_score: number;
  market_summary: string;
  // Next-Level Additions
  market_factors?: string[];
  target_demographics?: string[];
  research_sources?: string[];
}

// ─── Agent B: Brutal Critic ─────────────────────────────────
export interface RiskAnalysis {
  failure_reasons: string[];
  scalability_issues: string[];
  weakness_analysis: string;
  pivot_strategies: string[];
  risk_score: number;
  // Next-Level Additions
  red_flags?: string[];
  key_concerns?: string[];
  execution_factors?: string[];
  technology_assessment?: string;
  legal_regulatory_risks?: string[];

  // V2 Risk Heatmap Metrics (0-10)
  market_risk_score?: number;
  execution_risk_score?: number;
  financial_risk_score?: number;
  tech_risk_score?: number;
  regulatory_risk_score?: number;
}

// ─── Agent C: Financial Analyst ──────────────────────────────
export interface FinancialAnalysis {
  revenue_model_evaluation: string;
  major_cost_drivers: string[];
  break_even_complexity: "Low" | "Medium" | "High";
  funding_requirement_level: string;
  roi_potential_score: number;
  financial_feasibility_score: number;
  // Next-Level Additions
  green_lights?: string[];
  key_strengths?: string[];
  revenue_projections?: string;
  strategic_opportunities?: string[];
}

// ─── Aggregated Scores ──────────────────────────────────────
export interface AggregatedScores {
  market_score: number;
  risk_score: number;
  financial_score: number;
  final_viability_score: number;
  classification: "High Risk" | "Moderate Potential" | "Strong Potential";
  investment_recommendation: string;
  executive_summary: string;

  // V2 Strategic Core Metrics
  founder_alignment_score?: number; // 0-10 match
  confidence_index?: number; // 0-100 AI Confidence
  competitive_gap_points?: string[]; // Bullet points
}

// ─── Full Validation Result ──────────────────────────────────
export interface ValidationResult {
  input: IdeaInput;
  structuredIdea: StructuredIdea;
  marketAnalysis: MarketAnalysis;
  riskAnalysis: RiskAnalysis;
  financialAnalysis: FinancialAnalysis;
  scores: AggregatedScores;
}

// ─── History ─────────────────────────────────────────────────
export interface ValidationHistoryItem {
  id: string;
  createdAt: string;
  ideaSummary: string;
  finalScore: number;
  classification: string;
  result: ValidationResult;
  isPublic?: boolean;
}
