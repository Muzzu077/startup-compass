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

// ─── Gemini Client ──────────────────────────────────────────
const getApiKeys = (): string[] => {
    const keys: string[] = [];
    const key1 = import.meta.env.VITE_GEMINI_API_KEY;
    const key2 = import.meta.env.VITE_GEMINI_API_KEY_2;
    if (key1) keys.push(key1);
    if (key2) keys.push(key2);
    if (keys.length === 0) {
        throw new Error(
            "Gemini API key not found. Please set VITE_GEMINI_API_KEY in your .env file."
        );
    }
    return keys;
};

/**
 * Call Gemini via local proxy using fetch() to bypass browser network restrictions.
 * Tries each API key in sequence.
 */
async function callGemini<T>(prompt: string): Promise<T> {
    const apiKeys = getApiKeys();
    let lastError: Error | null = null;
    const model = "gemini-2.0-flash";

    for (const apiKey of apiKeys) {
        try {
            // Use local proxy path defined in vite.config.ts
            // /api/gemini -> https://generativelanguage.googleapis.com
            const url = `/api/gemini/v1beta/models/${model}:generateContent?key=${apiKey}`;

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: {
                        temperature: 0.7,
                    }
                }),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(
                    errorData.error?.message || `API call failed with status ${response.status}`
                );
            }

            const data = await response.json();

            // Extract text from response structure
            let text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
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
                console.error("Failed to parse Gemini response:", text);
                throw new Error(
                    "Failed to parse AI response. The model returned invalid JSON. Please try again."
                );
            }
        } catch (err) {
            lastError = err instanceof Error ? err : new Error(String(err));
            const msg = lastError.message.toLowerCase();
            // If it's a parse error (not an API key issue), don't try next key
            if (msg.includes("parse") || msg.includes("invalid json")) {
                throw lastError;
            }
            console.warn(`Gemini API call failed with key ...${apiKey.slice(-4)}, trying next key:`, lastError.message);
            continue;
        }
    }

    // All keys failed — throw a descriptive error
    throw new Error(lastError?.message || "All Gemini API keys failed. Please check your keys.");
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
    const structuredIdea = await callGemini<StructuredIdea>(
        buildIdeaStructuringPrompt(input)
    );

    // Step 2 — Agent A: Market Research
    onStep?.("market");
    const marketAnalysis = await callGemini<MarketAnalysis>(
        buildMarketAgentPrompt(structuredIdea)
    );

    // Step 3 — Agent B: Brutal Critic
    onStep?.("critic");
    const riskAnalysis = await callGemini<RiskAnalysis>(
        buildCriticAgentPrompt(structuredIdea)
    );

    // Step 4 — Agent C: Financial Analyst
    onStep?.("financial");
    const financialAnalysis = await callGemini<FinancialAnalysis>(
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

/**
 * Interactive chat with a specific agent to refine its analysis.
 */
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
        const updated = await callGemini<MarketAnalysis>(prompt);
        context.marketAnalysis = updated;
    } else if (agentType === "critic") {
        const updated = await callGemini<RiskAnalysis>(prompt);
        context.riskAnalysis = updated;
    } else {
        const updated = await callGemini<FinancialAnalysis>(prompt);
        context.financialAnalysis = updated;
    }

    // Recompute scores based on modified agent analysis
    context.scores = computeScores(context.marketAnalysis, context.riskAnalysis, context.financialAnalysis);

    // Return a cloned object to trigger React state updates
    return { ...context };
}
