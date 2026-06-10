import { Link, useLocation } from "wouter";
import { LayoutDashboard, BookOpen, Code2, Gamepad2, Trophy } from "lucide-react";

const items = [
  { icon: LayoutDashboard, label: "Home",     href: "/dashboard" },
  { icon: BookOpen,        label: "Learn",    href: "/learning-paths" },
  { icon: Code2,           label: "Practice", href: "/practice" },
  { icon: Gamepad2,        label: "Games",    href: "/mini-games" },
  { icon: Trophy,          label: "Awards",   href: "/achievements" },
];

export function MobileHeader() {
  return (
    <header
      className="lg:hidden flex items-center justify-between px-4 py-3 sticky top-0 z-40"
      style={{ background: "rgba(9,9,11,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)" }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-base font-bold"
          style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}
        >
          🔵
        </div>
        <span className="text-lg font-display font-bold gradient-text">LoopyL</span>
      </div>
    </header>
  );
}

export function MobileNavbar() {
  const [location] = useLocation();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-2 pb-2"
      style={{ background: "rgba(9,9,11,0.95)", backdropFilter: "blur(16px)", borderTop: "1px solid var(--border)" }}
    >
      <div className="flex justify-around items-center pt-2">
        {items.map(({ icon: Icon, label, href }) => {
          const isActive = location === href || (href !== "/dashboard" && location.startsWith(href));
          return (
            <Link key={href} href={href}>
              <div className="flex flex-col items-center gap-1 py-1 px-3 cursor-pointer">
                <div
                  className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${
                    isActive ? "glow-brand" : ""
                  }`}
                  style={isActive ? { background: "rgba(99,102,241,0.2)" } : {}}
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: isActive ? "var(--brand-light)" : "var(--text-muted)" }}
                  />
                </div>
                <span
                  className="text-[10px] font-medium"
                  style={{ color: isActive ? "var(--brand-light)" : "var(--text-muted)" }}
                >
                  {label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
