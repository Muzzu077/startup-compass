import type {
    IdeaInput,
    StructuredIdea,
    MarketAnalysis,
    RiskAnalysis,
    FinancialAnalysis,
    ValidationResult,
} from "@/types/validation";
import {
    buildIdeaStructuringPrompt,
    buildMarketAgentPrompt,
    buildCriticAgentPrompt,
    buildFinancialAgentPrompt,
} from "./promptTemplates";
import { computeScores } from "./scoringEngine";

const getOpenRouterKey = (): string => {
    const key = import.meta.env.VITE_OPENROUTER_API_KEY;
    if (!key) {
        throw new Error("OpenRouter API key not found. Please set VITE_OPENROUTER_API_KEY in your .env file.");
    }
    return key;
};

// Model specified by user
const MODEL = "arcee-ai/trinity-large-preview:free";

/**
 * Call OpenRouter API via local proxy using fetch().
 */
async function callOpenRouter<T>(prompt: string): Promise<T> {
    const apiKey = getOpenRouterKey();

    try {
        // Use local proxy path defined in vite.config.ts
        // /api/openrouter -> https://openrouter.ai
        const url = "/api/openrouter/api/v1/chat/completions";

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": window.location.origin || "http://localhost:8080", // Required by OpenRouter for free models sometimes
                "X-Title": "Startup Compass",
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [
                    { role: "user", content: prompt }
                ],
                temperature: 0.7,
                response_format: { type: "json_object" } // Force JSON mode if supported
            }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error("OpenRouter Error:", errorData);
            throw new Error(
                errorData.error?.message || `API call failed with status ${response.status}`
            );
        }

        const data = await response.json();

        // Extract text from OpenAI-compatible response structure
        let text = data.choices?.[0]?.message?.content || "";
        text = text.trim();

        if (!text) {
            throw new Error("Empty response from AI model");
        }

        // Strip markdown code fences if present
        if (text.startsWith("```")) {
            text = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
        }

        try {
            return JSON.parse(text) as T;
        } catch {
            console.error("Failed to parse AI response:", text);
            throw new Error(
                "Failed to parse AI response. The model returned invalid JSON. Please try again."
            );
        }
    } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        console.error("AI Service Error:", error);
        throw error;
    }
}

// ─── Analysis step names for progress tracking ──────────────
export type AnalysisStep =
    | "structuring"
    | "market"
    | "critic"
    | "financial"
    | "scoring";

export const ANALYSIS_STEPS: { key: AnalysisStep; label: string }[] = [
    { key: "structuring", label: "Structuring your idea..." },
    { key: "market", label: "Agent A: Market Research..." },
    { key: "critic", label: "Agent B: Risk Evaluation..." },
    { key: "financial", label: "Agent C: Financial Analysis..." },
    { key: "scoring", label: "Computing viability score..." },
];

/**
 * Run the full multi-agent analysis pipeline.
 *
 * Takes an optional `onStep` callback to report progress.
 */
export async function runFullAnalysis(
    input: IdeaInput,
    onStep?: (step: AnalysisStep) => void
): Promise<ValidationResult> {
    // Step 1 — Structure the idea
    onStep?.("structuring");
    const structuredIdea = await callOpenRouter<StructuredIdea>(
        buildIdeaStructuringPrompt(input)
    );

    // Step 2 — Agent A: Market Research
    onStep?.("market");
    const marketAnalysis = await callOpenRouter<MarketAnalysis>(
        buildMarketAgentPrompt(structuredIdea)
    );

    // Step 3 — Agent B: Brutal Critic
    onStep?.("critic");
    const riskAnalysis = await callOpenRouter<RiskAnalysis>(
        buildCriticAgentPrompt(structuredIdea)
    );

    // Step 4 — Agent C: Financial Analyst
    onStep?.("financial");
    const financialAnalysis = await callOpenRouter<FinancialAnalysis>(
        buildFinancialAgentPrompt(structuredIdea)
    );

    // Step 5 — Scoring Engine
    onStep?.("scoring");
    const scores = computeScores(marketAnalysis, riskAnalysis, financialAnalysis);

    return {
        input,
        structuredIdea,
        marketAnalysis,
        riskAnalysis,
        financialAnalysis,
        scores,
    };
}

export async function chatWithAgent(
    agentType: "market" | "critic" | "financial",
    context: ValidationResult,
    userQuestion: string
): Promise<ValidationResult> {
    const sectionData =
        agentType === "market" ? context.marketAnalysis :
            agentType === "critic" ? context.riskAnalysis :
                context.financialAnalysis;

    const prompt = `You are the ${agentType.toUpperCase()} agent for Startup Compass.
Here is the originally structured idea:
${JSON.stringify(context.structuredIdea, null, 2)}

Here is YOUR current analysis output:
${JSON.stringify(sectionData, null, 2)}

The user has the following question, dispute, or clarification regarding your analysis:
"${userQuestion}"

Instructions:
1. Address the user's point and REVISE your analysis accordingly. 
2. Return ONLY a valid JSON object that exactly matches your original output schema.
3. Keep the same JSON keys. Update the arrays/strings/scores to reflect the newly provided context.`;

    if (agentType === "market") {
        const updated = await callOpenRouter<MarketAnalysis>(prompt);
        context.marketAnalysis = updated;
    } else if (agentType === "critic") {
        const updated = await callOpenRouter<RiskAnalysis>(prompt);
        context.riskAnalysis = updated;
    } else {
        const updated = await callOpenRouter<FinancialAnalysis>(prompt);
        context.financialAnalysis = updated;
    }

    // Recompute scores based on modified agent analysis
    context.scores = computeScores(context.marketAnalysis, context.riskAnalysis, context.financialAnalysis);

    // Return a cloned object to trigger React state updates
    return { ...context };
}
