import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function xpToNextLevel(xp: number): { current: number; needed: number; progress: number } {
  const xpPerLevel = 200;
  const current = xp % xpPerLevel;
  return { current, needed: xpPerLevel, progress: (current / xpPerLevel) * 100 };
}

export function levelLabel(level: number): string {
  if (level < 3) return "Newcomer";
  if (level < 5) return "Explorer";
  if (level < 8) return "Practitioner";
  if (level < 12) return "Coder";
  if (level < 18) return "Engineer";
  if (level < 25) return "Architect";
  return "Master";
}

export function difficultyColor(diff: string) {
  if (diff === "Easy" || diff === "Beginner") return "badge-easy";
  if (diff === "Medium" || diff === "Intermediate") return "badge-medium";
  return "badge-hard";
}

export function rarityColor(rarity: string) {
  switch (rarity) {
    case "legendary": return "text-yellow-400 bg-yellow-400/10 border-yellow-400/25";
    case "epic":      return "text-purple-400 bg-purple-400/10 border-purple-400/25";
    case "rare":      return "text-blue-400 bg-blue-400/10 border-blue-400/25";
    default:          return "text-zinc-400 bg-zinc-400/10 border-zinc-400/25";
  }
}

export function formatXP(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k`;
  return String(xp);
}

export function timeAgo(date: Date): string {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
