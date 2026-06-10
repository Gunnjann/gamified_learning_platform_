import { z } from "zod";

// ─── User ─────────────────────────────────────────────────────────────────────
export interface User {
  id: number;
  username: string;
  password: string;
  firstName: string;
  email: string;
  xp: number;
  level: number;
  streak: number;
  lastLogin: Date | null;
  avatar: string; // initials or emoji
  joinedAt: Date;
}

export const insertUserSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(20),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1, "First name is required"),
  email: z.string().email("Invalid email address"),
});

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginData = z.infer<typeof loginSchema>;

// ─── Learning Paths ────────────────────────────────────────────────────────────
export interface LearningPath {
  id: number;
  title: string;
  description: string;
  category: "C" | "C++";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  totalLessons: number;
  iconColor: string;
  icon: string;
  tags: string[];
}

// ─── Lessons ──────────────────────────────────────────────────────────────────
export interface Lesson {
  id: number;
  pathId: number;
  title: string;
  description: string;
  content: string; // markdown
  order: number;
  xpReward: number;
  type: "concept" | "practice" | "quiz";
}

// ─── User Progress ─────────────────────────────────────────────────────────────
export interface UserProgress {
  id: number;
  userId: number;
  pathId: number;
  lessonId: number;
  completed: boolean;
  completedAt: Date | null;
}

// ─── Coding Challenges ────────────────────────────────────────────────────────
export interface CodingChallenge {
  id: number;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  starterCode: string;
  expectedOutput: string;
  hint: string;
  category: "C" | "C++";
  xpReward: number;
  tags: string[];
}

// ─── Achievements ─────────────────────────────────────────────────────────────
export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  rarity: "common" | "rare" | "epic" | "legendary";
  condition: string;
}

export interface UserAchievement {
  id: number;
  userId: number;
  achievementId: number;
  unlockedAt: Date;
  achievement: Achievement;
}

// ─── Mini Games ───────────────────────────────────────────────────────────────
export interface MiniGame {
  id: number;
  title: string;
  description: string;
  type: "memory" | "quiz" | "fill-blanks" | "code-order";
  icon: string;
  iconBgColor: string;
  xpReward: number;
  bestScore?: number;
}

// ─── Daily Goals ──────────────────────────────────────────────────────────────
export interface DailyGoal {
  id: number;
  title: string;
  description: string;
  target: number;
  progress: number;
  xpReward: number;
  icon: string;
  completed: boolean;
}

// ─── Leaderboard ──────────────────────────────────────────────────────────────
export interface LeaderboardEntry {
  id: number;
  username: string;
  firstName: string;
  xp: number;
  level: number;
  streak: number;
  rank: number;
}
