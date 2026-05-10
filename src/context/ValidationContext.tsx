
import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { ValidationResult, IdeaInput, ValidationHistoryItem } from "@/types/validation";
import {
    AnalysisStep,
    runFullAnalysis,
} from "@/services/openRouterService";
import { saveValidation, getHistory, updateValidation } from "@/services/historyService";
import { useAuth } from "@/context/AuthContext";
import { trackAnalysisStarted, trackAnalysisCompleted, trackAnalysisFailed } from "@/services/trustflowService";

interface ValidationContextValue {
    /** Current validation result (null if none run yet) */
    result: ValidationResult | null;
    /** Current validation ID */
    currentId: string | null;
    /** Analysis in progress */
    isAnalyzing: boolean;
    /** Current step during analysis */
    currentStep: AnalysisStep | null;
    /** Error message if analysis failed */
    error: string | null;
    /** Run the full analysis pipeline */
    analyze: (input: IdeaInput) => Promise<{ success: boolean; error?: string }>;
    /** Validation history from localStorage */
    history: ValidationHistoryItem[];
    /** Load a past result into the current view */
    loadResult: (result: ValidationResult, id?: string) => void;
    /** Update result directly after agent chat */
    setUpdatedResult: (result: ValidationResult) => Promise<void>;
    /** Refresh history from localStorage */
    refreshHistory: () => void;
}

const ValidationContext = createContext<ValidationContextValue | null>(null);

export function ValidationProvider({ children }: { children: React.ReactNode }) {
    const [result, setResult] = useState<ValidationResult | null>(null);
    const [currentId, setCurrentId] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [currentStep, setCurrentStep] = useState<AnalysisStep | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [history, setHistory] = useState<ValidationHistoryItem[]>([]);

    // Auth context to get current user ID
    const { user } = useAuth();
    const userId = user?.id || "";

    // Load history when user changes
    useEffect(() => {
        if (userId) {
            getHistory(userId).then(setHistory);
        } else {
            setHistory([]);
        }
    }, [userId]);

    const refreshHistory = useCallback(async () => {
        if (userId) {
            setHistory(await getHistory(userId));
        }
    }, [userId]);

    const analyze = useCallback(async (input: IdeaInput): Promise<{ success: boolean; error?: string }> => {
        setIsAnalyzing(true);
        setError(null);
        setCurrentStep("structuring");

        // TrustFlow: track analysis start
        trackAnalysisStarted(userId, input.industry, input.scenarioToggle);

        try {
            const validationResult = await runFullAnalysis(input, (step) => {
                setCurrentStep(step);
            });
            setResult(validationResult);

            // TrustFlow: track successful completion
            trackAnalysisCompleted(
                userId,
                validationResult.scores.final_viability_score,
                validationResult.scores.classification
            );

            // Persist to history if user is logged in.
            if (userId) {
                try {
                    const saved = await saveValidation(validationResult, userId);
                    setCurrentId(saved.id);
                    setHistory(await getHistory(userId));
                } catch (dbErr) {
                    console.warn("Could not save result to history (non-fatal):", dbErr);
                }
            }
            return { success: true };
        } catch (err) {
            const message = err instanceof Error ? err.message : "Analysis failed. Please try again.";
            setError(message);
            console.error("Analysis error:", err);

            // TrustFlow: track failure
            trackAnalysisFailed(userId, message);

            return { success: false, error: message };
        } finally {
            setIsAnalyzing(false);
            setCurrentStep(null);
        }
    }, [userId]);

    const loadResult = useCallback((r: ValidationResult, id?: string) => {
        setResult(r);
        if (id) setCurrentId(id);
        setError(null);
    }, []);

    const setUpdatedResult = useCallback(async (newResult: ValidationResult) => {
        // Clone object to ensure state update triggers
        const clonedResult = { ...newResult };
        setResult(clonedResult);
        if (userId && currentId) {
            try {
                await updateValidation(currentId, clonedResult);
                await refreshHistory();
            } catch (err) {
                console.error("Failed to update validation in history:", err);
            }
        }
    }, [userId, currentId, refreshHistory]);

    return (
        <ValidationContext.Provider
            value={{
                result,
                currentId,
                isAnalyzing,
                currentStep,
                error,
                analyze,
                history,
                loadResult,
                setUpdatedResult,
                refreshHistory,
            }}
        >
            {children}
        </ValidationContext.Provider>
    );
}

export function useValidation() {
    const ctx = useContext(ValidationContext);
    if (!ctx) {
        throw new Error("useValidation must be used within a ValidationProvider");
    }
    return ctx;
}
