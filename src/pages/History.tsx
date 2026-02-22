import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Clock, Trash2, ArrowRight, Sparkles, Share2, SplitSquareHorizontal, CheckCircle2, Circle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useValidation } from "@/context/ValidationContext";
import { deleteValidation, clearHistory, togglePublic } from "@/services/historyService";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const getScoreColor = (score: number) => {
    if (score >= 7) return "text-emerald-500";
    if (score >= 4) return "text-amber-500";
    return "text-red-500";
};

const getBadgeClass = (classification: string) => {
    if (classification.includes("Strong")) return "bg-emerald-500/10 text-emerald-500 border-emerald-500/30";
    if (classification.includes("Moderate")) return "bg-amber-500/10 text-amber-500 border-amber-500/30";
    return "bg-red-500/10 text-red-500 border-red-500/30";
};

const History = () => {
    const navigate = useNavigate();
    const { history, loadResult, refreshHistory } = useValidation();
    const { user } = useAuth();
    const userId = user?.id || "";
    const [confirmClear, setConfirmClear] = useState(false);
    const [isCompareMode, setIsCompareMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const handleView = (item: typeof history[0]) => {
        loadResult(item.result, item.id);
        navigate("/dashboard");
    };

    const handleShare = async (item: typeof history[0]) => {
        try {
            if (!item.isPublic) {
                await togglePublic(item.id, true);
                refreshHistory();
            }
            const url = `${window.location.origin}/report/${item.id}`;
            await navigator.clipboard.writeText(url);
            toast.success("Public link copied to clipboard!");
        } catch (error) {
            toast.error("Failed to share report");
        }
    };

    const handleDelete = async (id: string) => {
        if (userId) {
            await deleteValidation(id, userId);
            refreshHistory();
        }
    };

    const handleClearAll = async () => {
        if (userId) {
            await clearHistory(userId);
            refreshHistory();
            setConfirmClear(false);
        }
    };

    const toggleSelection = (id: string) => {
        setSelectedIds((prev) => {
            if (prev.includes(id)) return prev.filter((i) => i !== id);
            if (prev.length >= 2) return [prev[1], id]; // Keep last 2 selected
            return [...prev, id];
        });
    };

    const handleCompareSubmit = () => {
        if (selectedIds.length === 2) {
            navigate(`/compare?id1=${selectedIds[0]}&id2=${selectedIds[1]}`);
        } else {
            toast.error("Please select exactly 2 ideas to compare.");
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="relative pt-28 pb-20">
                <div className="orb w-[400px] h-[400px] bg-purple-glow -top-20 -left-40 animate-pulse-glow" />
                <div className="orb w-[300px] h-[300px] bg-cyan-glow bottom-0 -right-20 animate-pulse-glow" style={{ animationDelay: "2s" }} />

                <div className="container mx-auto px-6 relative z-10 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between mb-10"
                    >
                        <div>
                            <h1 className="font-display text-3xl md:text-4xl font-bold">
                                Validation <span className="gradient-text">History</span>
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                {history.length} past {history.length === 1 ? "validation" : "validations"}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            {isCompareMode ? (
                                <>
                                    <button
                                        onClick={() => {
                                            setIsCompareMode(false);
                                            setSelectedIds([]);
                                        }}
                                        className="px-4 py-2 rounded-lg border border-border text-foreground text-sm font-medium"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleCompareSubmit}
                                        disabled={selectedIds.length !== 2}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedIds.length === 2
                                                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                                : "bg-muted text-muted-foreground cursor-not-allowed"
                                            }`}
                                    >
                                        Compare ({selectedIds.length}/2)
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => setIsCompareMode(true)}
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-sm font-medium transition-all"
                                    >
                                        <SplitSquareHorizontal className="w-4 h-4" />
                                        Compare Ideas
                                    </button>
                                    {confirmClear ? (
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-muted-foreground">Are you sure?</span>
                                            <button
                                                onClick={handleClearAll}
                                                className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-medium"
                                            >
                                                Yes, clear all
                                            </button>
                                            <button
                                                onClick={() => setConfirmClear(false)}
                                                className="px-4 py-2 rounded-lg border border-border text-foreground text-sm font-medium"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setConfirmClear(true)}
                                            className="px-4 py-2 rounded-lg border border-border text-muted-foreground text-sm font-medium hover:text-foreground hover:bg-secondary transition-all"
                                        >
                                            Clear All
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    </motion.div>

                    {history.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card p-12 text-center"
                        >
                            <Sparkles className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                            <h3 className="font-display font-semibold text-foreground text-xl mb-2">No validations yet</h3>
                            <p className="text-muted-foreground mb-6">
                                Submit your first startup idea to see analysis results here.
                            </p>
                            <button
                                onClick={() => navigate("/validate")}
                                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-display font-semibold inline-flex items-center gap-2"
                            >
                                Validate an Idea <ArrowRight className="w-4 h-4" />
                            </button>
                        </motion.div>
                    ) : (
                        <div className="space-y-4">
                            <AnimatePresence mode="popLayout">
                                {history.map((item, i) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
                                        exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
                                        className="glass-card-hover p-6 flex flex-col md:flex-row items-start md:items-center gap-4"
                                    >
                                        <div
                                            className="flex-1 min-w-0 cursor-pointer"
                                            onClick={() => isCompareMode && toggleSelection(item.id)}
                                        >
                                            <p className="text-foreground font-medium text-sm mb-1 truncate">
                                                {item.ideaSummary}
                                            </p>
                                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {new Date(item.createdAt).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                        day: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            {isCompareMode && (
                                                <button onClick={() => toggleSelection(item.id)} className="mr-2">
                                                    {selectedIds.includes(item.id) ? (
                                                        <CheckCircle2 className="w-6 h-6 text-primary" />
                                                    ) : (
                                                        <Circle className="w-6 h-6 text-muted-foreground hover:text-foreground" />
                                                    )}
                                                </button>
                                            )}
                                            <div className="text-center">
                                                <p className={`font-display text-2xl font-bold ${getScoreColor(item.finalScore)}`}>
                                                    {item.finalScore}
                                                </p>
                                                <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${getBadgeClass(item.classification)}`}>
                                                    {item.classification}
                                                </span>
                                            </div>

                                            <button
                                                onClick={() => handleView(item)}
                                                className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                                            >
                                                View
                                            </button>
                                            <button
                                                onClick={() => handleShare(item)}
                                                className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                                                title="Share Public Report"
                                            >
                                                <Share2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default History;
