import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../hooks/use-auth";
import { Layout } from "../components/layout";
import { motion } from "framer-motion";
import { rarityColor } from "../lib/utils";
import { Lock, Trophy } from "lucide-react";

export default function Achievements() {
  const { user } = useAuth();
  const { data: allAchievements } = useQuery<any[]>({ queryKey: ["/api/achievements"] });
  const { data: userAchievements } = useQuery<any[]>({
    queryKey: [`/api/users/${user?.id}/achievements`],
    enabled: !!user,
  });

  const unlockedIds = new Set(userAchievements?.map(ua => ua.achievementId) || []);
  const totalXPFromAchievements = userAchievements?.reduce((sum, ua) => sum + (ua.achievement?.xpReward || 0), 0) || 0;

  const rarityOrder = { legendary: 0, epic: 1, rare: 2, common: 3 };
  const sorted = [...(allAchievements || [])].sort((a, b) => {
    const aUnlocked = unlockedIds.has(a.id) ? 0 : 1;
    const bUnlocked = unlockedIds.has(b.id) ? 0 : 1;
    if (aUnlocked !== bUnlocked) return aUnlocked - bUnlocked;
    return (rarityOrder[a.rarity as keyof typeof rarityOrder] ?? 4) - (rarityOrder[b.rarity as keyof typeof rarityOrder] ?? 4);
  });

  return (
    <Layout title="Achievements" subtitle="Unlock badges by completing lessons, challenges, and maintaining streaks">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Unlocked", value: `${unlockedIds.size}/${allAchievements?.length || 0}`, emoji: "🏆" },
          { label: "XP from Badges", value: `+${totalXPFromAchievements}`, emoji: "⭐" },
          { label: "Legendary", value: String(allAchievements?.filter(a => a.rarity === "legendary" && unlockedIds.has(a.id)).length || 0), emoji: "💎" },
          { label: "Epic", value: String(allAchievements?.filter(a => a.rarity === "epic" && unlockedIds.has(a.id)).length || 0), emoji: "🟣" },
        ].map(s => (
          <div key={s.label} className="glass p-4 rounded-2xl text-center">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <p className="text-xl font-display font-bold">{s.value}</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Rarity Legend */}
      <div className="flex flex-wrap gap-3 mb-6">
        {(["legendary", "epic", "rare", "common"] as const).map(r => (
          <div key={r} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${rarityColor(r)}`}>
            <div className="w-1.5 h-1.5 rounded-full bg-current" />
            {r.charAt(0).toUpperCase() + r.slice(1)}
          </div>
        ))}
      </div>

      {/* Achievement Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((achievement: any, i: number) => {
          const unlocked = unlockedIds.has(achievement.id);
          const ua = userAchievements?.find(u => u.achievementId === achievement.id);

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2 }}
              className={`relative overflow-hidden rounded-2xl p-5 transition-all duration-300 ${
                unlocked ? "glass" : "glass opacity-50"
              }`}
              style={unlocked ? { border: `1px solid ${getRarityBorderColor(achievement.rarity)}` } : {}}
            >
              {/* Glow for legendary */}
              {unlocked && achievement.rarity === "legendary" && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ boxShadow: "inset 0 0 30px rgba(251,191,36,0.08)" }} />
              )}

              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                  unlocked ? "" : "grayscale"
                }`} style={{
                  background: unlocked ? `${getRarityBgColor(achievement.rarity)}` : "var(--bg-3)"
                }}>
                  {unlocked ? achievement.icon : <Lock className="w-5 h-5" style={{ color: "var(--text-muted)" }} />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-display font-bold text-sm">{achievement.title}</h3>
                    <span className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${rarityColor(achievement.rarity)}`}>
                      {achievement.rarity}
                    </span>
                  </div>
                  <p className="text-xs mb-2" style={{ color: "var(--text-secondary)" }}>{achievement.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="xp-badge">+{achievement.xpReward} XP</span>
                    {unlocked && ua?.unlockedAt && (
                      <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                        {new Date(ua.unlockedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* All Locked placeholder */}
      {userAchievements?.length === 0 && (
        <div className="mt-8 glass p-8 rounded-2xl text-center">
          <Trophy className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <h3 className="font-display font-bold mb-2">No Achievements Yet</h3>
          <p style={{ color: "var(--text-muted)" }}>Complete lessons and challenges to unlock your first badge!</p>
        </div>
      )}
    </Layout>
  );
}

function getRarityBorderColor(rarity: string): string {
  switch (rarity) {
    case "legendary": return "rgba(251,191,36,0.35)";
    case "epic":      return "rgba(168,85,247,0.35)";
    case "rare":      return "rgba(59,130,246,0.35)";
    default:          return "rgba(113,113,122,0.25)";
  }
}

function getRarityBgColor(rarity: string): string {
  switch (rarity) {
    case "legendary": return "rgba(251,191,36,0.15)";
    case "epic":      return "rgba(168,85,247,0.15)";
    case "rare":      return "rgba(59,130,246,0.15)";
    default:          return "rgba(113,113,122,0.12)";
  }
}
