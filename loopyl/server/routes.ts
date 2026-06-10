import { Express } from "express";
import { createServer } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import type { User } from "../shared/schema";

export async function registerRoutes(app: Express) {
  setupAuth(app);

  // ── Learning Paths ─────────────────────────────────────────────────────────
  app.get("/api/learning-paths", async (_req, res) => {
    try {
      res.json(await storage.getLearningPaths());
    } catch {
      res.status(500).json({ message: "Failed to fetch learning paths" });
    }
  });

  app.get("/api/learning-paths/:id", async (req, res) => {
    try {
      const path = await storage.getLearningPath(parseInt(req.params.id));
      if (!path) return res.status(404).json({ message: "Not found" });
      res.json(path);
    } catch {
      res.status(500).json({ message: "Failed to fetch learning path" });
    }
  });

  // ── Lessons ────────────────────────────────────────────────────────────────
  app.get("/api/learning-paths/:pathId/lessons", async (req, res) => {
    try {
      res.json(await storage.getLessons(parseInt(req.params.pathId)));
    } catch {
      res.status(500).json({ message: "Failed to fetch lessons" });
    }
  });

  app.get("/api/lessons/:id", async (req, res) => {
    try {
      const lesson = await storage.getLesson(parseInt(req.params.id));
      if (!lesson) return res.status(404).json({ message: "Not found" });
      res.json(lesson);
    } catch {
      res.status(500).json({ message: "Failed to fetch lesson" });
    }
  });

  // ── User Progress ──────────────────────────────────────────────────────────
  app.get("/api/users/:userId/progress/:pathId", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = parseInt(req.params.userId);
    if ((req.user as User).id !== userId) return res.sendStatus(403);
    try {
      res.json(await storage.getUserProgress(userId, parseInt(req.params.pathId)));
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  app.get("/api/users/:userId/progress", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = parseInt(req.params.userId);
    if ((req.user as User).id !== userId) return res.sendStatus(403);
    try {
      res.json(await storage.getUserAllProgress(userId));
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  app.post("/api/users/:userId/progress", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = parseInt(req.params.userId);
    if ((req.user as User).id !== userId) return res.sendStatus(403);

    try {
      const { pathId, lessonId, completed } = req.body;
      const progress = await storage.createOrUpdateProgress(userId, pathId, lessonId, completed);

      if (completed) {
        const lesson = await storage.getLesson(lessonId);
        if (lesson) {
          await storage.updateUserXP(userId, lesson.xpReward);
          // Check achievements
          const allProgress = await storage.getUserAllProgress(userId);
          const completedCount = allProgress.filter(p => p.completed).length;
          if (completedCount === 1) await storage.unlockAchievement(userId, 1);
          if (completedCount >= 5) await storage.unlockAchievement(userId, 2);
        }
      }

      const updatedUser = await storage.getUser(userId);
      res.json({ progress, user: updatedUser ? (() => { const { password, ...safe } = updatedUser; return safe; })() : null });
    } catch {
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  // ── Coding Challenges ──────────────────────────────────────────────────────
  app.get("/api/coding-challenges", async (_req, res) => {
    try {
      res.json(await storage.getCodingChallenges());
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  app.get("/api/coding-challenges/:id", async (req, res) => {
    try {
      const challenge = await storage.getCodingChallenge(parseInt(req.params.id));
      if (!challenge) return res.status(404).json({ message: "Not found" });
      res.json(challenge);
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  // ── Achievements ───────────────────────────────────────────────────────────
  app.get("/api/achievements", async (_req, res) => {
    try {
      res.json(await storage.getAchievements());
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  app.get("/api/users/:userId/achievements", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = parseInt(req.params.userId);
    if ((req.user as User).id !== userId) return res.sendStatus(403);
    try {
      res.json(await storage.getUserAchievements(userId));
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  // ── Mini Games ─────────────────────────────────────────────────────────────
  app.get("/api/mini-games", async (_req, res) => {
    try {
      res.json(await storage.getMiniGames());
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  // Award XP for completing a mini game
  app.post("/api/mini-games/:id/complete", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as User).id;
    const games = await storage.getMiniGames();
    const game = games.find(g => g.id === parseInt(req.params.id));
    if (!game) return res.status(404).json({ message: "Game not found" });

    try {
      const updatedUser = await storage.updateUserXP(userId, game.xpReward);
      const { password, ...safe } = updatedUser!;
      res.json({ message: `+${game.xpReward} XP earned!`, user: safe });
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  // ── Daily Goals ────────────────────────────────────────────────────────────
  app.get("/api/users/:userId/daily-goals", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = parseInt(req.params.userId);
    if ((req.user as User).id !== userId) return res.sendStatus(403);
    try {
      res.json(await storage.getDailyGoals(userId));
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  // ── Leaderboard ────────────────────────────────────────────────────────────
  app.get("/api/leaderboard", async (_req, res) => {
    try {
      res.json(await storage.getLeaderboard());
    } catch {
      res.status(500).json({ message: "Failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
