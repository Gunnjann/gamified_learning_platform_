import { Link } from "wouter";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "var(--bg-0)" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-sm"
      >
        <div className="text-8xl mb-6 animate-float inline-block">🔵</div>
        <h1 className="text-6xl font-display font-bold gradient-text mb-3">404</h1>
        <h2 className="text-xl font-display font-bold mb-3">Page Not Found</h2>
        <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
          Looks like this page took a wrong pointer dereference. Let's get you back on track!
        </p>
        <Link href="/dashboard">
          <button className="btn-primary">
            <Home className="w-4 h-4" /> Go to Dashboard
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
