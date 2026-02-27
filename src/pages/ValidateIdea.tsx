import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Rocket, Sparkles, TrendingUp, Shield, Brain, CheckCircle, Cpu,
  ChevronRight, ChevronLeft, Lightbulb, Globe, DollarSign, User, ClipboardList
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useValidation } from "@/context/ValidationContext";
import { ANALYSIS_STEPS, type AnalysisStep } from "@/services/openRouterService";
import { useToast } from "@/hooks/use-toast";

type FormState = {
  idea: string;
  industry: string;
  targetMarket: string;
  pricingModel: string;
  founderBackground: string;
  scenarioToggle: "B2B" | "B2C" | "B2B2C" | "D2C" | "Marketplace";
  investorPersona: string;
};

const stepIcons: Record<AnalysisStep, React.ElementType> = {
  structuring: Cpu,
  market: TrendingUp,
  critic: Shield,
  financial: Brain,
  scoring: Sparkles,
};

const WIZARD_STEPS = [
  { id: "idea", label: "Your Idea", icon: Lightbulb },
  { id: "industry", label: "Industry", icon: Globe },
  { id: "targetMarket", label: "Target Market", icon: TrendingUp },
  { id: "pricingModel", label: "Pricing Model", icon: DollarSign },
  { id: "founder", label: "Founder & Settings", icon: User },
  { id: "summary", label: "Review & Launch", icon: ClipboardList },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.35, ease: "easeOut" as const } },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.25 } }),
};

const INDUSTRIES = [
  "FinTech", "HealthTech", "EdTech", "E-Commerce", "SaaS / B2B Software",
  "Consumer App", "AI / ML", "Logistics", "CleanTech", "Real Estate",
  "Gaming", "Legal Tech", "HR Tech", "Media / Creator Economy", "Other",
];

const PRICING_MODELS = [
  { value: "subscription", label: "Subscription (SaaS)", desc: "Recurring monthly/annual revenue" },
  { value: "freemium", label: "Freemium", desc: "Free tier with paid upgrades" },
  { value: "one-time", label: "One-time Purchase", desc: "Single payment per product/license" },
  { value: "marketplace", label: "Marketplace / Commission", desc: "Take a cut of each transaction" },
  { value: "advertising", label: "Advertising", desc: "Monetize through ads" },
  { value: "other", label: "Other", desc: "Custom or hybrid model" },
];

// ── Shared input classes (dark-mode safe) ────────────────────
const inputCls =
  "w-full rounded-xl bg-secondary border border-border px-5 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-sm";

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between py-3 border-b border-border last:border-0">
    <span className="text-sm text-muted-foreground font-medium">{label}</span>
    <span className="text-sm font-semibold text-foreground text-right max-w-[60%]">{value || "—"}</span>
  </div>
);

const ValidateIdea = () => {
  const navigate = useNavigate();
  const { analyze, isAnalyzing, currentStep } = useValidation();
  const { toast } = useToast();

  const [wizardStep, setWizardStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState<FormState>({
    idea: "",
    industry: "",
    targetMarket: "",
    pricingModel: "",
    founderBackground: "",
    scenarioToggle: "B2B",
    investorPersona: "Standard",
  });

  const goNext = () => { setDirection(1); setWizardStep(s => Math.min(s + 1, WIZARD_STEPS.length - 1)); };
  const goBack = () => { setDirection(-1); setWizardStep(s => Math.max(s - 1, 0)); };

  const canProceed = () => {
    const id = WIZARD_STEPS[wizardStep].id;
    if (id === "idea") return form.idea.trim().length >= 20;
    if (id === "industry") return !!form.industry;
    if (id === "targetMarket") return form.targetMarket.trim().length >= 5;
    if (id === "pricingModel") return !!form.pricingModel;
    return true;
  };

  const handleSubmit = async () => {
    const result = await analyze({
      idea: form.idea, targetMarket: form.targetMarket,
      industry: form.industry, pricingModel: form.pricingModel,
      founderBackground: form.founderBackground,
      scenarioToggle: form.scenarioToggle,
      investorPersona: form.investorPersona as any,
    });
    if (result.success) { navigate("/dashboard"); }
    else {
      toast({ title: "Analysis Failed", description: result.error || "Something went wrong.", variant: "destructive" });
    }
  };

  const currentStepIndex = currentStep ? ANALYSIS_STEPS.findIndex(s => s.key === currentStep) : -1;
  const stepDef = WIZARD_STEPS[wizardStep];
  const progress = (wizardStep / (WIZARD_STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative pt-24 pb-20 min-h-screen flex flex-col">
        {/* Subtle dot grid */}
        <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 max-w-2xl flex-1 flex flex-col">

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="font-display text-4xl font-black text-foreground mb-2">
              Validate Your{" "}
              <span className="gradient-text-accent">Startup Idea</span>
            </h1>
            <p className="text-muted-foreground text-base">Answer a few questions and let our AI agents do the heavy lifting.</p>
          </motion.div>

          {/* Progress steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              {WIZARD_STEPS.map((s, i) => {
                const Icon = s.icon;
                const done = i < wizardStep;
                const active = i === wizardStep;
                return (
                  <div key={s.id} className="flex flex-col items-center gap-1">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${done ? "bg-accent border-accent text-white" :
                        active ? "bg-card border-accent text-accent shadow-sm" :
                          "bg-card border-border text-muted-foreground"
                      }`}>
                      {done ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <span className={`hidden sm:block text-[10px] font-bold uppercase tracking-wider transition-colors ${active ? "text-accent" : "text-muted-foreground"
                      }`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Progress bar */}
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "hsl(var(--accent))" }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Analysis overlay */}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-card rounded-2xl border border-border shadow-xl p-8 mb-8"
              >
                <div className="text-center mb-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: "hsl(var(--accent))" }}
                  >
                    <Sparkles className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="font-display font-black text-foreground text-xl">Analyzing Your Idea</h3>
                  <p className="text-muted-foreground text-sm mt-1">Three AI agents are working independently…</p>
                </div>
                <div className="space-y-3">
                  {ANALYSIS_STEPS.map((step, i) => {
                    const Icon = stepIcons[step.key];
                    const isActive = i === currentStepIndex;
                    const isDone = i < currentStepIndex;
                    return (
                      <div
                        key={step.key}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? "bg-accent/10 border border-accent/30" :
                            isDone ? "bg-secondary" : ""
                          }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-accent text-white" :
                            isDone ? "bg-emerald-500/20 text-emerald-500" :
                              "bg-secondary text-muted-foreground"
                          }`}>
                          {isDone
                            ? <CheckCircle className="w-4 h-4" />
                            : <Icon className={`w-4 h-4 ${isActive ? "animate-pulse" : ""}`} />
                          }
                        </div>
                        <span className={`text-sm font-medium ${isActive ? "text-foreground" :
                            isDone ? "text-muted-foreground" : "text-muted-foreground/50"
                          }`}>
                          {step.label}
                        </span>
                        {isActive && (
                          <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="ml-auto w-2 h-2 rounded-full bg-accent"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wizard card */}
          {!isAnalyzing && (
            <div className="flex-1 relative overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={wizardStep}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="bg-card rounded-2xl border border-border shadow-lg p-8"
                >
                  {/* Step header */}
                  <div className="flex items-center gap-3 mb-8">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white"
                      style={{ background: "hsl(var(--accent))" }}
                    >
                      <stepDef.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="editorial-label text-accent">Step {wizardStep + 1} of {WIZARD_STEPS.length}</p>
                      <h2 className="text-xl font-display font-black text-foreground">{stepDef.label}</h2>
                    </div>
                  </div>

                  {/* ── Step 0: Idea ── */}
                  {stepDef.id === "idea" && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Describe your startup idea <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        autoFocus rows={6} value={form.idea}
                        onChange={e => setForm({ ...form, idea: e.target.value })}
                        placeholder="What problem does it solve? What's your proposed solution? Who is it for? The more detail you give, the better the analysis."
                        className={`${inputCls} resize-none leading-relaxed`}
                      />
                      <p className="text-xs text-muted-foreground">{form.idea.length} characters · minimum 20 recommended</p>
                    </div>
                  )}

                  {/* ── Step 1: Industry ── */}
                  {stepDef.id === "industry" && (
                    <div className="space-y-4">
                      <label className="block text-sm font-semibold text-foreground">
                        Which industry best fits your idea? <span className="text-destructive">*</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {INDUSTRIES.map(ind => (
                          <button key={ind} type="button" onClick={() => setForm({ ...form, industry: ind })}
                            className={`px-4 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 text-left ${form.industry === ind
                                ? "border-accent bg-accent/10 text-accent"
                                : "border-border bg-secondary text-foreground hover:border-accent/50"
                              }`}
                          >
                            {ind}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={INDUSTRIES.includes(form.industry) ? "" : form.industry}
                        onChange={e => setForm({ ...form, industry: e.target.value })}
                        placeholder="Or type a custom industry…"
                        className={inputCls}
                      />
                    </div>
                  )}

                  {/* ── Step 2: Target Market ── */}
                  {stepDef.id === "targetMarket" && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Who is your target market? <span className="text-destructive">*</span>
                      </label>
                      <input autoFocus type="text" value={form.targetMarket}
                        onChange={e => setForm({ ...form, targetMarket: e.target.value })}
                        placeholder="e.g., SMBs in North America, Students aged 18–25, Remote-first teams"
                        className={inputCls}
                      />
                      <p className="text-xs text-muted-foreground">Be specific — geography, segment, and company size all help.</p>
                    </div>
                  )}

                  {/* ── Step 3: Pricing Model ── */}
                  {stepDef.id === "pricingModel" && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        What's your pricing model? <span className="text-destructive">*</span>
                      </label>
                      <div className="space-y-2.5">
                        {PRICING_MODELS.map(pm => (
                          <button key={pm.value} type="button" onClick={() => setForm({ ...form, pricingModel: pm.value })}
                            className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border-2 transition-all duration-200 text-left ${form.pricingModel === pm.value
                                ? "border-accent bg-accent/10"
                                : "border-border bg-secondary hover:border-accent/50"
                              }`}
                          >
                            <div>
                              <p className={`text-sm font-bold ${form.pricingModel === pm.value ? "text-accent" : "text-foreground"}`}>{pm.label}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{pm.desc}</p>
                            </div>
                            {form.pricingModel === pm.value && <CheckCircle className="w-5 h-5 text-accent shrink-0" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── Step 4: Founder + Settings ── */}
                  {stepDef.id === "founder" && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Founder background & edge <span className="text-muted-foreground text-xs font-normal ml-1">(optional)</span>
                        </label>
                        <input autoFocus type="text" value={form.founderBackground}
                          onChange={e => setForm({ ...form, founderBackground: e.target.value })}
                          placeholder="e.g., 10-yr ex-Stripe engineer, or First-time technical founder"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Market Scenario</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {(["B2B", "B2C", "B2B2C", "D2C", "Marketplace"] as const).map(scenario => (
                            <button key={scenario} type="button" onClick={() => setForm({ ...form, scenarioToggle: scenario })}
                              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${form.scenarioToggle === scenario
                                  ? "border-accent bg-accent/10 text-accent"
                                  : "border-border bg-secondary text-foreground hover:border-accent/50"
                                }`}
                            >
                              {scenario}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Investor Persona</label>
                        <div className="space-y-2">
                          {[
                            { value: "Standard", label: "Standard Analyst", desc: "Balanced, objective evaluation" },
                            { value: "Conservative VC", label: "Conservative VC", desc: "Focus on risk, moat & defensibility" },
                            { value: "Aggressive Angel", label: "Aggressive Angel", desc: "Focus on uncapped upside & growth" },
                            { value: "Bootstrap Mentor", label: "Bootstrap Mentor", desc: "Focus on cashflow & efficiency" },
                          ].map(p => (
                            <button key={p.value} type="button" onClick={() => setForm({ ...form, investorPersona: p.value })}
                              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all text-left ${form.investorPersona === p.value
                                  ? "border-accent bg-accent/10"
                                  : "border-border bg-secondary hover:border-accent/50"
                                }`}
                            >
                              <div>
                                <p className={`text-sm font-bold ${form.investorPersona === p.value ? "text-accent" : "text-foreground"}`}>{p.label}</p>
                                <p className="text-xs text-muted-foreground">{p.desc}</p>
                              </div>
                              {form.investorPersona === p.value && <CheckCircle className="w-4 h-4 text-accent shrink-0" />}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Step 5: Summary ── */}
                  {stepDef.id === "summary" && (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground mb-6">Review your answers before launching the analysis.</p>
                      <div className="bg-secondary rounded-xl px-5 py-2">
                        <SummaryRow label="Startup Idea" value={form.idea.length > 80 ? form.idea.slice(0, 80) + "…" : form.idea} />
                        <SummaryRow label="Industry" value={form.industry} />
                        <SummaryRow label="Target Market" value={form.targetMarket} />
                        <SummaryRow label="Pricing Model" value={PRICING_MODELS.find(p => p.value === form.pricingModel)?.label || form.pricingModel} />
                        <SummaryRow label="Founder Background" value={form.founderBackground || "Not provided"} />
                        <SummaryRow label="Market Scenario" value={form.scenarioToggle} />
                        <SummaryRow label="Investor Persona" value={form.investorPersona} />
                      </div>

                      <motion.button
                        onClick={handleSubmit} disabled={isAnalyzing}
                        whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
                        className="w-full mt-6 py-4 rounded-xl font-bold text-white text-base flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        style={{ background: "hsl(var(--accent))", boxShadow: "0 8px 24px -6px hsl(var(--accent) / 0.4)" }}
                      >
                        <Rocket className="w-5 h-5" />
                        Launch Analysis
                        <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Nav buttons */}
          {!isAnalyzing && stepDef.id !== "summary" && (
            <div className="flex items-center justify-between mt-6">
              <motion.button
                onClick={goBack} disabled={wizardStep === 0}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-foreground bg-card border border-border shadow-sm disabled:opacity-30 disabled:cursor-default transition-all hover:bg-secondary"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </motion.button>

              <motion.button
                onClick={goNext} disabled={!canProceed()}
                whileHover={{ scale: canProceed() ? 1.04 : 1 }} whileTap={{ scale: canProceed() ? 0.97 : 1 }}
                className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                style={{ background: "hsl(var(--accent))", boxShadow: canProceed() ? "0 4px 16px -4px hsl(var(--accent) / 0.4)" : "none" }}
              >
                Next <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          )}

          {!isAnalyzing && stepDef.id === "summary" && (
            <div className="mt-6">
              <motion.button
                onClick={goBack} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-foreground bg-card border border-border shadow-sm transition-all hover:bg-secondary"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </motion.button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ValidateIdea;
