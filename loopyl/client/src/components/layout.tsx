import { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { MobileHeader, MobileNavbar } from "./mobile-nav";
import { motion } from "framer-motion";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function Layout({ children, title, subtitle }: LayoutProps) {
  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg-0)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <MobileHeader />
        <motion.main
          className="flex-1 overflow-y-auto pb-24 lg:pb-0"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {(title || subtitle) && (
            <div
              className="px-6 lg:px-8 pt-8 pb-6 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              {title && (
                <h1 className="text-3xl font-display font-bold mb-1">{title}</h1>
              )}
              {subtitle && (
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{subtitle}</p>
              )}
            </div>
          )}
          <div className="px-4 lg:px-8 py-6">
            {children}
          </div>
        </motion.main>
        <MobileNavbar />
      </div>
    </div>
  );
}
