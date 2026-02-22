import type { ValidationResult, ValidationHistoryItem } from "@/types/validation";
import { supabase } from "@/lib/supabase";

export async function saveValidation(result: ValidationResult, userId: string): Promise<ValidationHistoryItem> {
    const item = {
        user_id: userId,
        idea_summary: result.input.idea.slice(0, 100) + (result.input.idea.length > 100 ? "..." : ""),
        classification: result.scores.classification,
        final_score: result.scores.final_viability_score,
        result,
    };

    const { data, error } = await supabase
        .from('validations')
        .insert(item)
        .select()
        .single();

    if (error) throw error;

    return {
        id: data.id,
        createdAt: data.created_at,
        ideaSummary: data.idea_summary,
        classification: data.classification,
        finalScore: data.final_score,
        result: data.result,
        isPublic: data.is_public,
    };
}

export async function getHistory(userId: string): Promise<ValidationHistoryItem[]> {
    if (!userId) return [];

    const { data, error } = await supabase
        .from('validations')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching history:", error);
        return [];
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.map((d: any) => ({
        id: d.id,
        createdAt: d.created_at,
        ideaSummary: d.idea_summary,
        classification: d.classification,
        finalScore: d.final_score,
        result: d.result,
        isPublic: d.is_public,
    }));
}

export async function getValidation(id: string): Promise<ValidationHistoryItem | null> {
    const { data, error } = await supabase
        .from('validations')
        .select('*')
        .eq('id', id)
        .single();

    if (error) return null;

    return {
        id: data.id,
        createdAt: data.created_at,
        ideaSummary: data.idea_summary,
        classification: data.classification,
        finalScore: data.final_score,
        result: data.result,
        isPublic: data.is_public,
    };
}

export async function deleteValidation(id: string, userId: string): Promise<void> {
    const { error } = await supabase
        .from('validations')
        .delete()
        .eq('id', id)
        .eq('user_id', userId);

    if (error) throw error;
}

export async function clearHistory(userId: string): Promise<void> {
    const { error } = await supabase
        .from('validations')
        .delete()
        .eq('user_id', userId);

    if (error) throw error;
}

export async function togglePublic(id: string, isPublic: boolean): Promise<void> {
    const { error } = await supabase
        .from('validations')
        .update({ is_public: isPublic })
        .eq('id', id);

    if (error) throw error;
}

export async function updateValidation(id: string, updatedResult: ValidationResult): Promise<void> {
    const { error } = await supabase
        .from('validations')
        .update({
            result: updatedResult,
            classification: updatedResult.scores.classification,
            final_score: updatedResult.scores.final_viability_score
        })
        .eq('id', id);

    if (error) throw error;
}
