import { Link, useLocation } from "wouter";
import { useAuth } from "../hooks/use-auth";
import { xpToNextLevel, levelLabel, formatXP } from "../lib/utils";
import {
  LayoutDashboard, BookOpen, Code2, Gamepad2,
  Trophy, Users, LogOut, Zap, Flame
} from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard",      href: "/dashboard" },
  { icon: BookOpen,        label: "Learning Paths", href: "/learning-paths" },
  { icon: Code2,           label: "Practice",       href: "/practice" },
  { icon: Gamepad2,        label: "Mini Games",     href: "/mini-games" },
  { icon: Trophy,          label: "Achievements",   href: "/achievements" },
  { icon: Users,           label: "Leaderboard",    href: "/leaderboard" },
];

export function Sidebar() {
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();

  if (!user) return null;

  const { current, needed, progress } = xpToNextLevel(user.xp);

  return (
    <aside
      className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0 overflow-y-auto scrollbar-hide"
      style={{ background: "var(--bg-1)", borderRight: "1px solid var(--border)" }}
    >
      {/* Logo */}
      <div className="p-6 pb-4">
        <Link href="/dashboard">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold shadow-lg"
              style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}
            >
              🔵
            </div>
            <div>
              <span className="text-xl font-display font-bold gradient-text">LoopyL</span>
              <p className="text-[10px] font-mono" style={{ color: "var(--text-muted)" }}>v2.0 — Learn C/C++</p>
            </div>
          </div>
        </Link>
      </div>

      {/* User Card */}
      <div className="mx-4 mb-5 p-4 rounded-2xl" style={{ background: "var(--bg-2)", border: "1px solid var(--border)" }}>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
            style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "white" }}
          >
            {user.firstName?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm truncate font-display">{user.firstName}</p>
            <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>@{user.username}</p>
          </div>
        </div>

        {/* XP Progress */}
        <div className="mb-2">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold" style={{ color: "var(--brand-light)" }}>
              Lv {user.level} · {levelLabel(user.level)}
            </span>
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              {current}/{needed} XP
            </span>
          </div>
          <div className="progress-track">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" style={{ color: "var(--brand-light)" }} />
            <span className="text-xs font-semibold font-mono">{formatXP(user.xp)} XP</span>
          </div>
          {user.streak > 0 && (
            <div className="streak-badge text-xs">
              <Flame className="w-3 h-3" />
              {user.streak}d
            </div>
          )}
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3">
        <p className="text-[10px] uppercase tracking-widest font-semibold px-3 mb-2" style={{ color: "var(--text-muted)" }}>Navigation</p>
        <ul className="space-y-0.5">
          {navItems.map(({ icon: Icon, label, href }) => {
            const isActive = location === href || (href !== "/dashboard" && location.startsWith(href));
            return (
              <li key={href}>
                <Link href={href}>
                  <div
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 ${
                      isActive ? "nav-item-active" : "hover:bg-white/5"
                    }`}
                  >
                    <Icon
                      className="w-4 h-4 shrink-0"
                      style={{ color: isActive ? "var(--brand-light)" : "var(--text-muted)" }}
                    />
                    <span
                      className="text-sm font-medium"
                      style={{ color: isActive ? "var(--brand-light)" : "var(--text-secondary)" }}
                    >
                      {label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-dot"
                        className="ml-auto w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--brand)" }}
                      />
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
        <button
          onClick={() => logoutMutation.mutate()}
          disabled={logoutMutation.isPending}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 hover:bg-red-500/10 group"
        >
          <LogOut className="w-4 h-4 shrink-0 text-zinc-500 group-hover:text-red-400 transition-colors" />
          <span className="text-sm font-medium text-zinc-500 group-hover:text-red-400 transition-colors">
            {logoutMutation.isPending ? "Logging out…" : "Log Out"}
          </span>
        </button>
      </div>
    </aside>
  );
}
