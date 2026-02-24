import { useState } from "react";
import { Send, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { useValidation } from "@/context/ValidationContext";
import { chatWithAgent } from "@/services/openRouterService";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AgentChatProps {
    agentType: "market" | "critic" | "financial";
}

export function AgentChat({ agentType }: AgentChatProps) {
    const { result, setUpdatedResult } = useValidation();
    const [question, setQuestion] = useState("");
    const [isChatting, setIsChatting] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const getAgentLabel = () => {
        switch (agentType) {
            case "market": return "Market Intelligence Analyst";
            case "critic": return "Risk Operations Critic";
            case "financial": return "Principal Financial Strategy Associate";
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim() || !result) return;

        setIsChatting(true);
        try {
            const updatedContext = await chatWithAgent(agentType, result, question);
            await setUpdatedResult(updatedContext);
            toast.success(`${getAgentLabel()} has updated their analysis based on your feedback!`);
            setQuestion("");
            setIsOpen(false);
        } catch (err) {
            toast.error("Agent failed to respond. Please try again.");
            console.error(err);
        } finally {
            setIsChatting(false);
        }
    };

    if (!isOpen) {
        return (
            <Button
                variant="outline"
                onClick={() => setIsOpen(true)}
                className="w-full mt-4 bg-background border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
            >
                <Sparkles className="w-4 h-4 mr-2 text-primary" />
                Consult Your Analyst
            </Button>
        );
    }

    return (
        <div className="mt-4 p-4 rounded-lg bg-card border border-border">
            <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Clarify or Dispute {getAgentLabel()}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
                Tell the agent what they missed. They will reconsider your input and regenerate this section of the report.
            </p>

            <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                    type="text"
                    placeholder={`E.g., "Actually, I have a patent for this, so the risk is lower..."`}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    disabled={isChatting}
                    className="bg-background border-border text-sm flex-1"
                />
                <Button type="submit" disabled={isChatting || !question.trim()} className="shrink-0 bg-primary text-primary-foreground">
                    {isChatting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </Button>
            </form>
            <button
                onClick={() => setIsOpen(false)}
                className="text-[10px] text-muted-foreground hover:underline mt-2 inline-block"
            >
                Cancel
            </button>
        </div>
    );
}
