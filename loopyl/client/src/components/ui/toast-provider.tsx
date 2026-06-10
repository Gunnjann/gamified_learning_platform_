import { useState, useEffect } from "react";
import { addToastHandler } from "../../hooks/use-toast";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error" | "warning";
  duration?: number;
}

export function ToastProvider() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    return addToastHandler((toast) => {
      setToasts(prev => [...prev, toast]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== toast.id));
      }, toast.duration || 4000);
    });
  }, []);

  const remove = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));

  const icon = (variant: Toast["variant"]) => {
    if (variant === "success") return <CheckCircle className="w-4 h-4 text-emerald-400" />;
    if (variant === "error") return <AlertCircle className="w-4 h-4 text-red-400" />;
    return <Info className="w-4 h-4 text-brand-400" style={{ color: "var(--brand-light)" }} />;
  };

  const borderColor = (variant: Toast["variant"]) => {
    if (variant === "success") return "border-emerald-500/30";
    if (variant === "error") return "border-red-500/30";
    return "border-[rgba(99,102,241,0.3)]";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 500, damping: 40 }}
            className={`pointer-events-auto glass flex items-start gap-3 p-4 shadow-2xl border ${borderColor(t.variant)}`}
          >
            <div className="mt-0.5">{icon(t.variant)}</div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm font-display" style={{ color: "var(--text-primary)" }}>{t.title}</p>
              {t.description && <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>{t.description}</p>}
            </div>
            <button onClick={() => remove(t.id)} className="shrink-0 p-0.5 rounded-md hover:bg-white/10 transition-colors">
              <X className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
