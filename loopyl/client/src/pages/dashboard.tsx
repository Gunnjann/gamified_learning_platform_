import { useAuth } from "../hooks/use-auth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Layout } from "../components/layout";
import { motion } from "framer-motion";
import { apiRequest } from "../lib/queryClient";
import { xpToNextLevel, levelLabel, formatXP, difficultyColor } from "../lib/utils";
import {
  BookOpen, Code2, Gamepad2, ChevronRight, Zap,
  Flame, Trophy, Star, TrendingUp, Lock
} from "lucide-react";

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="glass p-5 rounded-2xl flex items-center gap-4"
    >
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: color }}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-display font-bold">{value}</p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</p>
      </div>
    </motion.div>
  );
}

function GoalCard({ goal, index }: { goal: any; index: number }) {
  const pct = Math.min(100, Math.round((goal.progress / goal.target) * 100));
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass p-4 rounded-2xl"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{goal.icon}</span>
          <span className="text-sm font-semibold font-display">{goal.title}</span>
        </div>
        <span className="xp-badge">+{goal.xpReward} XP</span>
      </div>
      <div className="progress-track mb-2">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
          style={goal.completed ? { background: "linear-gradient(90deg,#10b981,#34d399)" } : {}}
        />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
          {goal.progress}/{goal.target}
        </span>
        {goal.completed && (
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
            ✓ Done
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: dailyGoals } = useQuery<any[]>({
    queryKey: [`/api/users/${user?.id}/daily-goals`],
    enabled: !!user,
  });

  const { data: learningPaths } = useQuery<any[]>({ queryKey: ["/api/learning-paths"] });
  const { data: challenges } = useQuery<any[]>({ queryKey: ["/api/coding-challenges"] });
  const { data: miniGames } = useQuery<any[]>({ queryKey: ["/api/mini-games"] });
  const { data: leaderboard } = useQuery<any[]>({ queryKey: ["/api/leaderboard"] });
  const { data: allProgress } = useQuery<any[]>({
    queryKey: [`/api/users/${user?.id}/progress`],
    enabled: !!user,
  });

  const { current, needed, progress } = xpToNextLevel(user?.xp || 0);
  const completedLessons = allProgress?.filter(p => p.completed).length || 0;

  // Compute per-path completions
  const pathProgress = (pathId: number) => {
    const done = allProgress?.filter(p => p.pathId === pathId && p.completed).length || 0;
    const total = learningPaths?.find(p => p.id === pathId)?.totalLessons || 1;
    return { done, total, pct: Math.round((done / total) * 100) };
  };

  if (!user) return null;

  const topChallenge = challenges?.[0];
  const myRank = leaderboard?.findIndex(l => l.id === user.id);

  return (
    <Layout>
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl p-8 mb-8"
        style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", border: "1px solid rgba(99,102,241,0.2)" }}
      >
        {/* Decorative orbs */}
        <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full opacity-20 blur-2xl pointer-events-none"
          style={{ background: "radial-gradient(circle,#6366f1,transparent)" }} />
        <div className="absolute -bottom-6 left-1/3 w-32 h-32 rounded-full opacity-15 blur-2xl pointer-events-none"
          style={{ background: "radial-gradient(circle,#8b5cf6,transparent)" }} />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shadow-xl"
                style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "white" }}>
                {user.firstName?.[0]?.toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold">Hey, {user.firstName}! 👋</h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                  {levelLabel(user.level)} · Level {user.level}
                </p>
              </div>
            </div>
            {user.streak > 0 && (
              <div className="streak-badge inline-flex mt-2">
                <Flame className="w-4 h-4" />
                {user.streak} day streak — keep it up!
              </div>
            )}
          </div>

          {/* XP Progress */}
          <div className="sm:min-w-56 glass p-4 rounded-2xl">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4" style={{ color: "var(--brand-light)" }} />
                <span className="text-sm font-semibold font-display">{formatXP(user.xp)} XP</span>
              </div>
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                Lv {user.level} → {user.level + 1}
              </span>
            </div>
            <div className="progress-track">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <p className="text-xs mt-1.5 text-right font-mono" style={{ color: "var(--text-muted)" }}>
              {current}/{needed} XP to next level
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<BookOpen className="w-5 h-5 text-white" />} label="Lessons Done" value={String(completedLessons)} color="rgba(99,102,241,0.25)" />
        <StatCard icon={<Flame className="w-5 h-5 text-orange-400" />} label="Day Streak" value={`${user.streak}🔥`} color="rgba(249,115,22,0.2)" />
        <StatCard icon={<Zap className="w-5 h-5 text-yellow-400" />} label="Total XP" value={formatXP(user.xp)} color="rgba(234,179,8,0.2)" />
        <StatCard icon={<TrendingUp className="w-5 h-5 text-emerald-400" />} label="Leaderboard" value={myRank !== undefined && myRank >= 0 ? `#${myRank + 1}` : "–"} color="rgba(16,185,129,0.2)" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="xl:col-span-2 space-y-8">
          {/* Daily Goals */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-display font-bold">Daily Goals</h3>
              <span className="text-xs px-2 py-1 rounded-full font-mono" style={{ background: "var(--bg-3)", color: "var(--text-muted)" }}>
                {dailyGoals?.filter(g => g.completed).length || 0}/{dailyGoals?.length || 3} done
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(dailyGoals || [{icon:"📚",title:"Complete 2 Lessons",target:2,progress:0,xpReward:30,completed:false},{icon:"💻",title:"Solve 1 Challenge",target:1,progress:0,xpReward:25,completed:false},{icon:"🎮",title:"Play a Mini Game",target:1,progress:0,xpReward:20,completed:false}]).map((g: any, i: number) => (
                <GoalCard key={g.id || i} goal={g} index={i} />
              ))}
            </div>
          </section>

          {/* Continue Learning */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-display font-bold">Continue Learning</h3>
              <Link href="/learning-paths">
                <span className="text-sm flex items-center gap-1 cursor-pointer transition-colors" style={{ color: "var(--brand-light)" }}>
                  View all <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
            <div className="space-y-3">
              {(learningPaths || []).slice(0, 2).map((path: any, i: number) => {
                const { done, total, pct } = pathProgress(path.id);
                return (
                  <motion.div
                    key={path.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-hover p-5 rounded-2xl cursor-pointer"
                  >
                    <Link href={`/lessons/${path.id}`}>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                          style={{ background: `${path.iconColor}20`, border: `1px solid ${path.iconColor}30` }}>
                          {path.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-semibold font-display truncate">{path.title}</h4>
                            <span className={difficultyColor(path.difficulty)}>{path.difficulty}</span>
                          </div>
                          <p className="text-xs mb-3 line-clamp-1" style={{ color: "var(--text-muted)" }}>{path.description}</p>
                          <div className="progress-track mb-1">
                            <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                              transition={{ duration: 1, delay: 0.4 + i * 0.1 }}
                              style={{ background: `linear-gradient(90deg, ${path.iconColor}, ${path.iconColor}aa)` }} />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{done}/{total} lessons</span>
                            <span className="text-xs font-semibold" style={{ color: path.iconColor }}>{pct}%</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Daily Challenge */}
          {topChallenge && (
            <section>
              <h3 className="text-xl font-display font-bold mb-4">Today's Challenge</h3>
              <div className="glass rounded-2xl overflow-hidden">
                <div className="p-5 border-b" style={{ borderColor: "var(--border)" }}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold font-display mb-1">{topChallenge.title}</h4>
                      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{topChallenge.description}</p>
                    </div>
                    <div className="flex flex-col gap-2 items-end shrink-0">
                      <span className={difficultyColor(topChallenge.difficulty)}>{topChallenge.difficulty}</span>
                      <span className="xp-badge">+{topChallenge.xpReward} XP</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 code-block rounded-none" style={{ borderRadius: 0, border: "none" }}>
                  <pre className="text-xs overflow-x-auto scrollbar-hide" style={{ color: "#a9b1d6", maxHeight: "140px" }}>
                    <code>{topChallenge.starterCode}</code>
                  </pre>
                </div>
                <div className="p-4 flex gap-3 border-t" style={{ borderColor: "var(--border)" }}>
                  <Link href={`/practice/${topChallenge.id}`}>
                    <button className="btn-primary">Solve Challenge →</button>
                  </Link>
                  <Link href="/practice">
                    <button className="btn-ghost">Browse All</button>
                  </Link>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Mini Games */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-display font-bold">Mini Games</h3>
              <Link href="/mini-games">
                <span className="text-sm flex items-center gap-1 cursor-pointer" style={{ color: "var(--brand-light)" }}>
                  All <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
            <div className="space-y-2">
              {(miniGames || []).slice(0, 3).map((game: any) => (
                <Link key={game.id} href={`/mini-games/${game.type}`}>
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="glass p-3 rounded-xl cursor-pointer flex items-center gap-3 group"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br ${game.iconBgColor}`}>
                      {game.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold font-display">{game.title}</p>
                      <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{game.description}</p>
                    </div>
                    <span className="xp-badge shrink-0">+{game.xpReward}</span>
                  </motion.div>
                </Link>
              ))}
            </div>
          </section>

          {/* Leaderboard */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-display font-bold">Leaderboard</h3>
              <Link href="/leaderboard">
                <span className="text-sm flex items-center gap-1 cursor-pointer" style={{ color: "var(--brand-light)" }}>
                  Full <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
            <div className="glass rounded-2xl overflow-hidden">
              {(leaderboard || []).slice(0, 5).map((entry: any, i: number) => {
                const isMe = entry.id === user.id;
                const medals = ["🥇", "🥈", "🥉"];
                return (
                  <div
                    key={entry.id}
                    className={`flex items-center gap-3 px-4 py-3 transition-colors ${i !== 0 ? "border-t" : ""} ${isMe ? "" : "hover:bg-white/3"}`}
                    style={{ borderColor: "var(--border)", background: isMe ? "rgba(99,102,241,0.08)" : "" }}
                  >
                    <span className="w-6 text-center text-sm font-mono" style={{ color: i < 3 ? "" : "var(--text-muted)" }}>
                      {i < 3 ? medals[i] : `${i + 1}`}
                    </span>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
                      style={{ background: isMe ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "var(--bg-3)", color: "white" }}>
                      {entry.firstName?.[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{isMe ? "You" : entry.username}</p>
                      <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>Lv {entry.level}</p>
                    </div>
                    <span className="text-sm font-semibold font-mono" style={{ color: isMe ? "var(--brand-light)" : "var(--text-secondary)" }}>
                      {formatXP(entry.xp)}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
