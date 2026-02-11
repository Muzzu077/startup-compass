import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-border py-12"
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 15 }}
            className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center"
          >
            <Zap className="w-3 h-3 text-primary" />
          </motion.div>
          <span className="font-display font-semibold text-sm text-foreground">
            Startup<span className="text-primary">Validator</span>
          </span>
        </Link>
        <p className="text-muted-foreground text-sm">
          AI-Powered Multi-Agent Startup Idea Validation System
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
