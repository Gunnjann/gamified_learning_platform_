import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../hooks/use-auth";
import { Layout } from "../components/layout";
import { motion } from "framer-motion";
import { formatXP, levelLabel } from "../lib/utils";
import { Flame, Zap, Trophy } from "lucide-react";

const MEDAL = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const { user } = useAuth();
  const { data: leaderboard, isLoading } = useQuery<any[]>({ queryKey: ["/api/leaderboard"] });

  const myRank = leaderboard?.findIndex(e => e.id === user?.id);
  const topThree = leaderboard?.slice(0, 3) || [];
  const rest = leaderboard?.slice(3) || [];

  return (
    <Layout title="Leaderboard" subtitle="See how you rank against other LoopyL learners">
      {/* Podium */}
      {!isLoading && topThree.length >= 3 && (
        <div className="flex items-end justify-center gap-4 mb-10">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-3">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold"
                style={{ background: "linear-gradient(135deg,#71717a,#a1a1aa)", color: "white" }}>
                {topThree[1]?.firstName?.[0]?.toUpperCase()}
              </div>
              <span className="absolute -top-2 -right-2 text-xl">🥈</span>
            </div>
            <p className="text-sm font-semibold text-center font-display mb-1 truncate max-w-20">{topThree[1]?.username}</p>
            <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{formatXP(topThree[1]?.xp)} XP</p>
            <div className="mt-2 w-20 rounded-t-xl flex items-end justify-center py-3 text-sm font-bold font-display"
              style={{ background: "linear-gradient(180deg,rgba(113,113,122,0.2),rgba(113,113,122,0.05))", height: "60px", color: "#a1a1aa" }}>
              2nd
            </div>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-3">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-xl font-bold shadow-xl"
                style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "white" }}>
                {topThree[0]?.firstName?.[0]?.toUpperCase()}
              </div>
              <span className="absolute -top-3 -right-2 text-2xl">🥇</span>
              {topThree[0]?.id === user?.id && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                  style={{ background: "var(--brand)" }}>
                  ★
                </div>
              )}
            </div>
            <p className="text-base font-bold text-center font-display mb-1 truncate max-w-24">{topThree[0]?.username}</p>
            <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{formatXP(topThree[0]?.xp)} XP</p>
            <div className="mt-2 w-24 rounded-t-xl flex items-end justify-center py-4 text-sm font-bold font-display"
              style={{ background: "linear-gradient(180deg,rgba(245,158,11,0.2),rgba(245,158,11,0.05))", height: "80px", color: "#fbbf24" }}>
              1st
            </div>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-base font-bold"
                style={{ background: "linear-gradient(135deg,#b45309,#d97706)", color: "white" }}>
                {topThree[2]?.firstName?.[0]?.toUpperCase()}
              </div>
              <span className="absolute -top-2 -right-2 text-lg">🥉</span>
            </div>
            <p className="text-sm font-semibold text-center font-display mb-1 truncate max-w-20">{topThree[2]?.username}</p>
            <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{formatXP(topThree[2]?.xp)} XP</p>
            <div className="mt-2 w-18 rounded-t-xl flex items-end justify-center py-2 text-sm font-bold font-display"
              style={{ background: "linear-gradient(180deg,rgba(180,83,9,0.2),rgba(180,83,9,0.05))", height: "44px", width: "72px", color: "#d97706" }}>
              3rd
            </div>
          </motion.div>
        </div>
      )}

      {/* Your Rank Banner */}
      {myRank !== undefined && myRank >= 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-4 rounded-2xl mb-6 flex items-center gap-4"
          style={{ border: "1px solid rgba(99,102,241,0.35)", background: "rgba(99,102,241,0.05)" }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg"
            style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "white" }}>
            {myRank < 3 ? MEDAL[myRank] : `#${myRank + 1}`}
          </div>
          <div className="flex-1">
            <p className="font-semibold font-display">Your Position: <span style={{ color: "var(--brand-light)" }}>#{myRank + 1}</span></p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>{formatXP(user?.xp)} XP · Level {user?.level} · {levelLabel(user?.level)}</p>
          </div>
          {user?.streak > 0 && (
            <div className="streak-badge">
              <Flame className="w-3.5 h-3.5" /> {user.streak}d
            </div>
          )}
        </motion.div>
      )}

      {/* Full Rankings Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b grid grid-cols-12 text-xs font-semibold uppercase tracking-wide"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)", background: "var(--bg-2)" }}>
          <span className="col-span-1">#</span>
          <span className="col-span-5">Player</span>
          <span className="col-span-2 text-right">Level</span>
          <span className="col-span-2 text-right">Streak</span>
          <span className="col-span-2 text-right">XP</span>
        </div>

        {isLoading ? (
          Array(8).fill(0).map((_, i) => (
            <div key={i} className="px-5 py-4 border-t shimmer h-16" style={{ borderColor: "var(--border)" }} />
          ))
        ) : (
          leaderboard?.map((entry: any, i: number) => {
            const isMe = entry.id === user?.id;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.4) }}
                className="px-5 py-3.5 border-t grid grid-cols-12 items-center transition-colors"
                style={{
                  borderColor: "var(--border)",
                  background: isMe ? "rgba(99,102,241,0.07)" : "",
                }}
              >
                {/* Rank */}
                <div className="col-span-1">
                  <span className="text-sm font-mono font-bold" style={{ color: i < 3 ? "" : "var(--text-muted)" }}>
                    {i < 3 ? MEDAL[i] : `${i + 1}`}
                  </span>
                </div>

                {/* Player */}
                <div className="col-span-5 flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                    style={isMe
                      ? { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "white" }
                      : { background: "var(--bg-3)", color: "var(--text-secondary)" }
                    }>
                    {entry.firstName?.[0]?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate font-display" style={{ color: isMe ? "var(--brand-light)" : "" }}>
                      {isMe ? "You" : entry.username}
                    </p>
                    <p className="text-xs truncate font-mono hidden sm:block" style={{ color: "var(--text-muted)" }}>
                      {levelLabel(entry.level)}
                    </p>
                  </div>
                </div>

                {/* Level */}
                <div className="col-span-2 text-right">
                  <span className="text-sm font-mono font-semibold" style={{ color: "var(--text-secondary)" }}>
                    Lv {entry.level}
                  </span>
                </div>

                {/* Streak */}
                <div className="col-span-2 text-right">
                  {entry.streak > 0 ? (
                    <span className="inline-flex items-center gap-1 text-xs text-orange-400 font-semibold">
                      <Flame className="w-3 h-3" /> {entry.streak}d
                    </span>
                  ) : (
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>—</span>
                  )}
                </div>

                {/* XP */}
                <div className="col-span-2 text-right">
                  <span className="text-sm font-mono font-bold" style={{ color: isMe ? "var(--brand-light)" : "var(--text-primary)" }}>
                    {formatXP(entry.xp)}
                  </span>
                  <span className="text-xs ml-1" style={{ color: "var(--text-muted)" }}>XP</span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </Layout>
  );
}
