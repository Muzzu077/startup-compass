import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Rocket, Sparkles, TrendingUp, Shield, Brain, CheckCircle, Cpu,
  ChevronRight, ChevronLeft, Lightbulb, Globe, DollarSign, User, Settings, ClipboardList
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useValidation } from "@/context/ValidationContext";
import { ANALYSIS_STEPS, type AnalysisStep } from "@/services/openRouterService";
import { useToast } from "@/hooks/use-toast";

// ── Types ────────────────────────────────────────────────────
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

// ── Wizard step definitions ──────────────────────────────────
const WIZARD_STEPS = [
  { id: "idea", label: "Your Idea", icon: Lightbulb },
  { id: "industry", label: "Industry", icon: Globe },
  { id: "targetMarket", label: "Target Market", icon: TrendingUp },
  { id: "pricingModel", label: "Pricing Model", icon: DollarSign },
  { id: "founder", label: "Founder & Settings", icon: User },
  { id: "summary", label: "Review & Launch", icon: ClipboardList },
];

// ── Slide animation variants ─────────────────────────────────
const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.35, ease: "easeOut" as const } },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.25 } }),
};

// ── Industry presets ─────────────────────────────────────────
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

// ── Summary row helper ───────────────────────────────────────
const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between py-3 border-b border-gray-100 last:border-0">
    <span className="text-sm text-gray-500 font-medium">{label}</span>
    <span className="text-sm font-semibold text-gray-900 text-right max-w-[60%]">{value || "—"}</span>
  </div>
);

// ── Main Component ───────────────────────────────────────────
const ValidateIdea = () => {
  const navigate = useNavigate();
  const { analyze, isAnalyzing, currentStep, error: errorMessage } = useValidation();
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

  // ── Navigation helpers ──────────────────────────────────────
  const goNext = () => {
    setDirection(1);
    setWizardStep((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setWizardStep((s) => Math.max(s - 1, 0));
  };

  // ── Validation per step ─────────────────────────────────────
  const canProceed = () => {
    const step = WIZARD_STEPS[wizardStep].id;
    if (step === "idea") return form.idea.trim().length >= 20;
    if (step === "industry") return !!form.industry;
    if (step === "targetMarket") return form.targetMarket.trim().length >= 5;
    if (step === "pricingModel") return !!form.pricingModel;
    return true; // founder + summary always valid
  };

  // ── Submit ──────────────────────────────────────────────────
  const handleSubmit = async () => {
    const result = await analyze({
      idea: form.idea,
      targetMarket: form.targetMarket,
      industry: form.industry,
      pricingModel: form.pricingModel,
      founderBackground: form.founderBackground,
      scenarioToggle: form.scenarioToggle,
      investorPersona: form.investorPersona as any,
    });

    if (result.success) {
      navigate("/dashboard");
    } else {
      toast({
        title: "Analysis Failed",
        description: result.error || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  // ── Analysis step index ─────────────────────────────────────
  const currentStepIndex = currentStep
    ? ANALYSIS_STEPS.findIndex((s) => s.key === currentStep)
    : -1;

  const stepDef = WIZARD_STEPS[wizardStep];
  const progress = ((wizardStep) / (WIZARD_STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 40%, #f8f0ff 100%)" }}>
      <Navbar />

      <div className="relative pt-24 pb-20 min-h-screen flex flex-col">
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #c7d2fe 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="container mx-auto px-6 relative z-10 max-w-2xl flex-1 flex flex-col">

          {/* ── Top Header ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-display text-4xl font-black text-gray-900 mb-2">
              Validate Your{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}>
                Startup Idea
              </span>
            </h1>
            <p className="text-gray-500 text-base">Answer a few questions and let our AI agents do the heavy lifting.</p>
          </motion.div>

          {/* ── Progress Bar ── */}
          <div className="mb-8">
            {/* Step pills */}
            <div className="flex items-center justify-between mb-3">
              {WIZARD_STEPS.map((s, i) => {
                const Icon = s.icon;
                const done = i < wizardStep;
                const active = i === wizardStep;
                return (
                  <div key={s.id} className="flex flex-col items-center gap-1">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${done
                          ? "bg-indigo-600 text-white"
                          : active
                            ? "bg-white border-2 border-indigo-600 text-indigo-600 shadow-md shadow-indigo-200"
                            : "bg-white border-2 border-gray-200 text-gray-300"
                        }`}
                    >
                      {done ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <span className={`hidden sm:block text-[10px] font-bold uppercase tracking-wider transition-colors ${active ? "text-indigo-600" : "text-gray-400"}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Bar */}
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #4f46e5, #7c3aed)" }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* ── Analysis Progress overlay ── */}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 mb-8"
              >
                <div className="text-center mb-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
                  >
                    <Sparkles className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="font-display font-black text-gray-900 text-xl">Analyzing Your Idea</h3>
                  <p className="text-gray-500 text-sm mt-1">Three AI agents are working independently…</p>
                </div>
                <div className="space-y-3">
                  {ANALYSIS_STEPS.map((step, i) => {
                    const Icon = stepIcons[step.key];
                    const isActive = i === currentStepIndex;
                    const isDone = i < currentStepIndex;
                    return (
                      <div
                        key={step.key}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? "bg-indigo-50 border border-indigo-200" : isDone ? "bg-gray-50" : ""
                          }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-indigo-600 text-white" : isDone ? "bg-emerald-100 text-emerald-600" : "bg-gray-100 text-gray-400"
                          }`}>
                          {isDone ? <CheckCircle className="w-4 h-4" /> : <Icon className={`w-4 h-4 ${isActive ? "animate-pulse" : ""}`} />}
                        </div>
                        <span className={`text-sm font-medium ${isActive ? "text-gray-900" : isDone ? "text-gray-500" : "text-gray-400"}`}>
                          {step.label}
                        </span>
                        {isActive && (
                          <motion.div
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="ml-auto w-2 h-2 rounded-full bg-indigo-500"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Step Card ── */}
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
                  className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8"
                >
                  {/* Step indicator */}
                  <div className="flex items-center gap-3 mb-8">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
                    >
                      <stepDef.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-500">
                        Step {wizardStep + 1} of {WIZARD_STEPS.length}
                      </p>
                      <h2 className="text-xl font-display font-black text-gray-900">{stepDef.label}</h2>
                    </div>
                  </div>

                  {/* ── Step 0: Idea ── */}
                  {stepDef.id === "idea" && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Describe your startup idea <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        autoFocus
                        rows={6}
                        value={form.idea}
                        onChange={(e) => setForm({ ...form, idea: e.target.value })}
                        placeholder="What problem does it solve? What's your proposed solution? Who is it for? The more detail you give, the better the analysis."
                        className="w-full rounded-2xl bg-gray-50 border border-gray-200 px-5 py-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all resize-none text-sm leading-relaxed"
                      />
                      <p className="text-xs text-gray-400">
                        {form.idea.length} characters · minimum 20 recommended
                      </p>
                    </div>
                  )}

                  {/* ── Step 1: Industry ── */}
                  {stepDef.id === "industry" && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-gray-700 mb-4">
                        Which industry best fits your idea? <span className="text-red-400">*</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {INDUSTRIES.map((ind) => (
                          <button
                            key={ind}
                            type="button"
                            onClick={() => setForm({ ...form, industry: ind })}
                            className={`px-4 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 text-left ${form.industry === ind
                                ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                                : "border-gray-200 bg-gray-50 text-gray-600 hover:border-indigo-300 hover:bg-indigo-50/40"
                              }`}
                          >
                            {ind}
                          </button>
                        ))}
                      </div>
                      {/* Custom input */}
                      <input
                        type="text"
                        value={INDUSTRIES.includes(form.industry) ? "" : form.industry}
                        onChange={(e) => setForm({ ...form, industry: e.target.value })}
                        placeholder="Or type a custom industry…"
                        className="w-full mt-3 rounded-2xl bg-gray-50 border border-gray-200 px-5 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                      />
                    </div>
                  )}

                  {/* ── Step 2: Target Market ── */}
                  {stepDef.id === "targetMarket" && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Who is your target market? <span className="text-red-400">*</span>
                      </label>
                      <input
                        autoFocus
                        type="text"
                        value={form.targetMarket}
                        onChange={(e) => setForm({ ...form, targetMarket: e.target.value })}
                        placeholder="e.g., SMBs in North America, Students aged 18–25, Remote-first teams"
                        className="w-full rounded-2xl bg-gray-50 border border-gray-200 px-5 py-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all text-sm"
                      />
                      <p className="text-xs text-gray-400 mt-2">Be specific — geography, segment, and company size all help the AI give better results.</p>
                    </div>
                  )}

                  {/* ── Step 3: Pricing Model ── */}
                  {stepDef.id === "pricingModel" && (
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-gray-700 mb-4">
                        What's your pricing model? <span className="text-red-400">*</span>
                      </label>
                      <div className="space-y-3">
                        {PRICING_MODELS.map((pm) => (
                          <button
                            key={pm.value}
                            type="button"
                            onClick={() => setForm({ ...form, pricingModel: pm.value })}
                            className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl border-2 transition-all duration-200 text-left ${form.pricingModel === pm.value
                                ? "border-indigo-500 bg-indigo-50"
                                : "border-gray-200 bg-gray-50 hover:border-indigo-300"
                              }`}
                          >
                            <div>
                              <p className={`text-sm font-bold ${form.pricingModel === pm.value ? "text-indigo-700" : "text-gray-800"}`}>
                                {pm.label}
                              </p>
                              <p className="text-xs text-gray-500 mt-0.5">{pm.desc}</p>
                            </div>
                            {form.pricingModel === pm.value && (
                              <CheckCircle className="w-5 h-5 text-indigo-500 shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── Step 4: Founder + Settings ── */}
                  {stepDef.id === "founder" && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Founder background & edge <span className="text-gray-400 text-xs font-normal ml-1">(optional)</span>
                        </label>
                        <input
                          autoFocus
                          type="text"
                          value={form.founderBackground}
                          onChange={(e) => setForm({ ...form, founderBackground: e.target.value })}
                          placeholder="e.g., 10-yr ex-Stripe engineer, or First-time technical founder"
                          className="w-full rounded-2xl bg-gray-50 border border-gray-200 px-5 py-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Market Scenario</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {(["B2B", "B2C", "B2B2C", "D2C", "Marketplace"] as const).map((scenario) => (
                            <button
                              key={scenario}
                              type="button"
                              onClick={() => setForm({ ...form, scenarioToggle: scenario })}
                              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${form.scenarioToggle === scenario
                                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                                  : "border-gray-200 bg-gray-50 text-gray-600 hover:border-indigo-300"
                                }`}
                            >
                              {scenario}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Investor Persona</label>
                        <div className="space-y-2">
                          {[
                            { value: "Standard", label: "Standard Analyst", desc: "Balanced, objective evaluation" },
                            { value: "Conservative VC", label: "Conservative VC", desc: "Focus on risk, moat & defensibility" },
                            { value: "Aggressive Angel", label: "Aggressive Angel", desc: "Focus on uncapped upside & growth" },
                            { value: "Bootstrap Mentor", label: "Bootstrap Mentor", desc: "Focus on cashflow & efficiency" },
                          ].map((p) => (
                            <button
                              key={p.value}
                              type="button"
                              onClick={() => setForm({ ...form, investorPersona: p.value })}
                              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all text-left ${form.investorPersona === p.value
                                  ? "border-indigo-500 bg-indigo-50"
                                  : "border-gray-200 bg-gray-50 hover:border-indigo-300"
                                }`}
                            >
                              <div>
                                <p className={`text-sm font-bold ${form.investorPersona === p.value ? "text-indigo-700" : "text-gray-800"}`}>{p.label}</p>
                                <p className="text-xs text-gray-500">{p.desc}</p>
                              </div>
                              {form.investorPersona === p.value && <CheckCircle className="w-4 h-4 text-indigo-500 shrink-0" />}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Step 5: Summary ── */}
                  {stepDef.id === "summary" && (
                    <div className="space-y-2">
                      <p className="text-sm text-gray-500 mb-6">Review your answers before launching the analysis.</p>
                      <div className="bg-gray-50 rounded-2xl px-5 py-2 space-y-0">
                        <SummaryRow label="Startup Idea" value={form.idea.length > 80 ? form.idea.slice(0, 80) + "…" : form.idea} />
                        <SummaryRow label="Industry" value={form.industry} />
                        <SummaryRow label="Target Market" value={form.targetMarket} />
                        <SummaryRow label="Pricing Model" value={PRICING_MODELS.find(p => p.value === form.pricingModel)?.label || form.pricingModel} />
                        <SummaryRow label="Founder Background" value={form.founderBackground || "Not provided"} />
                        <SummaryRow label="Market Scenario" value={form.scenarioToggle} />
                        <SummaryRow label="Investor Persona" value={form.investorPersona} />
                      </div>

                      {/* Launch button */}
                      <motion.button
                        onClick={handleSubmit}
                        disabled={isAnalyzing}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full mt-6 py-4 rounded-2xl font-black text-white text-lg flex items-center justify-center gap-3 shadow-xl shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}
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

          {/* ── Navigation Buttons ── */}
          {!isAnalyzing && stepDef.id !== "summary" && (
            <div className="flex items-center justify-between mt-6">
              <motion.button
                onClick={goBack}
                disabled={wizardStep === 0}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-gray-600 bg-white border border-gray-200 shadow-sm disabled:opacity-30 disabled:cursor-default transition-all hover:border-gray-300"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </motion.button>

              <motion.button
                onClick={goNext}
                disabled={!canProceed()}
                whileHover={{ scale: canProceed() ? 1.04 : 1 }}
                whileTap={{ scale: canProceed() ? 0.97 : 1 }}
                className="flex items-center gap-2 px-8 py-3 rounded-2xl font-bold text-white shadow-lg shadow-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)" }}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          )}

          {/* ── Back button on summary ── */}
          {!isAnalyzing && stepDef.id === "summary" && (
            <div className="mt-6">
              <motion.button
                onClick={goBack}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-gray-600 bg-white border border-gray-200 shadow-sm transition-all hover:border-gray-300"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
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
