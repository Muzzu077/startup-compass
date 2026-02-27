import { motion } from "framer-motion";
import { Compass, Code2 } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-border py-10"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">

          {/* Left: Brand */}
          <Link to="/" className="flex items-center gap-2.5 group justify-center md:justify-start">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{ background: "hsl(var(--accent))" }}
            >
              <Compass className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-black text-sm text-foreground tracking-tight">
              Startup Compass
            </span>
          </Link>

          {/* Center: tagline — always truly centered */}
          <p className="text-muted-foreground text-xs text-center">
            AI-Powered Multi-Agent Startup Validation System
          </p>

          {/* Right: Developer credit */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center md:justify-end">
            <Code2 className="w-3.5 h-3.5 shrink-0" style={{ color: "hsl(var(--accent))" }} />
            <span>
              Developed by{" "}
              <span className="font-semibold text-foreground">Gadwal Mohammad Muzammil</span>
            </span>
          </div>

        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
