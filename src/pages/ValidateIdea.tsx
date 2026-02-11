import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Rocket, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ValidateIdea = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    idea: "",
    targetMarket: "",
    industry: "",
    pricingModel: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate processing, then navigate to dashboard with mock data
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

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

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card p-8 space-y-6"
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
              disabled={isSubmitting || !form.idea}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-lg glow-border flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isSubmitting ? (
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
