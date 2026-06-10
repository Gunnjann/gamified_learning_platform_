import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Layout } from "../components/layout";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function MiniGames() {
  const { data: games, isLoading } = useQuery<any[]>({ queryKey: ["/api/mini-games"] });

  return (
    <Layout title="Mini Games" subtitle="Make learning fun — play games that reinforce your C/C++ knowledge">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => <div key={i} className="h-40 rounded-2xl shimmer" />)
        ) : (
          games?.map((game: any, i: number) => {
            const href = game.type === "memory" ? "/mini-games/memory"
              : game.type === "quiz" ? "/mini-games/quiz"
              : `/mini-games/${game.type}`;

            return (
              <Link key={game.id} href={href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group"
                  style={{ background: "var(--bg-2)", border: "1px solid var(--border)" }}
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${game.iconBgColor}`}
                    style={{ opacity: 0.05 }} />

                  <div className="p-6 relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br ${game.iconBgColor} shadow-lg`}>
                        {game.icon}
                      </div>
                      <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--brand-light)" }} />
                    </div>

                    <h3 className="text-lg font-display font-bold mb-1">{game.title}</h3>
                    <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>{game.description}</p>

                    <div className="flex items-center justify-between">
                      <span className="xp-badge">+{game.xpReward} XP per win</span>
                      <span className="text-xs px-2 py-1 rounded-full font-mono"
                        style={{ background: "var(--bg-3)", color: "var(--text-muted)" }}>
                        {game.type}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })
        )}
      </div>

      {/* Coming Soon */}
      <div className="mt-8">
        <h3 className="text-lg font-display font-semibold mb-4" style={{ color: "var(--text-muted)" }}>Coming Soon</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl opacity-50">
          {[
            { icon: "🏃", title: "Code Sprint", desc: "Type code as fast as you can!" },
            { icon: "🐛", title: "Bug Hunt", desc: "Find and fix the bugs in 60 seconds" },
          ].map(g => (
            <div key={g.title} className="glass p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl">{g.icon}</div>
              <div>
                <p className="font-semibold font-display">{g.title}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
