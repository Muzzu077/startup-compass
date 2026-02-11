import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-primary/20 flex items-center justify-center">
            <Zap className="w-3 h-3 text-primary" />
          </div>
          <span className="font-display font-semibold text-sm text-foreground">
            Startup<span className="text-primary">Validator</span>
          </span>
        </Link>
        <p className="text-muted-foreground text-sm">
          AI-Powered Multi-Agent Startup Idea Validation System
        </p>
      </div>
    </footer>
  );
};

export default Footer;
