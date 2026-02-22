import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Rocket, Sparkles, TrendingUp, Shield, Brain, CheckCircle, Cpu } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useValidation } from "@/context/ValidationContext";
import { ANALYSIS_STEPS, type AnalysisStep } from "@/services/geminiService";
import { useToast } from "@/hooks/use-toast";

const stepIcons: Record<AnalysisStep, React.ElementType> = {
  structuring: Cpu,
  market: TrendingUp,
  critic: Shield,
  financial: Brain,
  scoring: Sparkles,
};

const ValidateIdea = () => {
  const navigate = useNavigate();
  const { analyze, isAnalyzing, currentStep, error: errorMessage } = useValidation();
  const { toast } = useToast();
  const [form, setForm] = useState({
    idea: "",
    targetMarket: "",
    industry: "",
    pricingModel: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await analyze({
      idea: form.idea,
      targetMarket: form.targetMarket,
      industry: form.industry,
      pricingModel: form.pricingModel,
    });
    if (success) {
      navigate("/dashboard");
    } else {
      toast({
        title: "Analysis Failed",
        description: errorMessage || "Something went wrong. Please check your API key and try again.",
        variant: "destructive",
      });
    }
  };

  // Find the current step index
  const currentStepIndex = currentStep
    ? ANALYSIS_STEPS.findIndex((s) => s.key === currentStep)
    : -1;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative pt-28 pb-20">
        <div className="orb w-[400px] h-[400px] bg-cyan-glow -top-20 -right-40 animate-pulse-glow" />
        <div className="orb w-[300px] h-[300px] bg-purple-glow bottom-0 -left-20 animate-pulse-glow" style={{ animationDelay: "2s" }} />

        <div className="container mx-auto px-6 relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Describe Your <span className="gradient-text">Startup Idea</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Our AI agents will analyze every angle of your concept.
            </p>
          </motion.div>

          {/* Analysis Progress Overlay */}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card p-8 mb-8"
              >
                <div className="text-center mb-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4"
                  >
                    <Sparkles className="w-6 h-6 text-primary" />
                  </motion.div>
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    Analyzing Your Idea
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    Three AI agents are working independently...
                  </p>
                </div>
                <div className="space-y-3">
                  {ANALYSIS_STEPS.map((step, i) => {
                    const Icon = stepIcons[step.key];
                    const isActive = i === currentStepIndex;
                    const isDone = i < currentStepIndex;
                    return (
                      <motion.div
                        key={step.key}
                        initial={{ opacity: 0.4 }}
                        animate={{
                          opacity: isDone || isActive ? 1 : 0.4,
                        }}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all ${isActive
                          ? "bg-primary/10 border border-primary/30"
                          : isDone
                            ? "bg-secondary"
                            : ""
                          }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isActive
                            ? "bg-primary text-primary-foreground"
                            : isDone
                              ? "bg-emerald-500/20 text-emerald-500"
                              : "bg-secondary text-muted-foreground"
                            }`}
                        >
                          {isDone ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Icon className={`w-4 h-4 ${isActive ? "animate-pulse" : ""}`} />
                          )}
                        </div>
                        <span
                          className={`text-sm font-medium ${isActive ? "text-foreground" : isDone ? "text-muted-foreground" : "text-muted-foreground/60"
                            }`}
                        >
                          {step.label}
                        </span>
                        {isActive && (
                          <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="ml-auto w-2 h-2 rounded-full bg-primary"
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isAnalyzing ? 0.3 : 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className={`glass-card p-8 space-y-6 ${isAnalyzing ? "pointer-events-none" : ""}`}
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Startup Idea Description <span className="text-destructive">*</span>
              </label>
              <textarea
                required
                rows={5}
                value={form.idea}
                onChange={(e) => setForm({ ...form, idea: e.target.value })}
                placeholder="Describe your startup idea in detail. What problem does it solve? What's the proposed solution?"
                className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Industry
                </label>
                <input
                  type="text"
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  placeholder="e.g., FinTech, HealthTech"
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Target Market
                </label>
                <input
                  type="text"
                  value={form.targetMarket}
                  onChange={(e) => setForm({ ...form, targetMarket: e.target.value })}
                  placeholder="e.g., SMBs in North America"
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Pricing Model
              </label>
              <select
                value={form.pricingModel}
                onChange={(e) => setForm({ ...form, pricingModel: e.target.value })}
                className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option value="">Select a pricing model</option>
                <option value="subscription">Subscription (SaaS)</option>
                <option value="freemium">Freemium</option>
                <option value="one-time">One-time Purchase</option>
                <option value="marketplace">Marketplace / Commission</option>
                <option value="advertising">Advertising</option>
                <option value="other">Other</option>
              </select>
            </div>

            <motion.button
              type="submit"
              disabled={isAnalyzing || !form.idea}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-lg glow-border flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin" />
                  Agents Analyzing...
                </>
              ) : (
                <>
                  <Rocket className="w-5 h-5" />
                  Launch Analysis
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ValidateIdea;
