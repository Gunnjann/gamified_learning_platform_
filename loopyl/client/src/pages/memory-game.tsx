import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../hooks/use-auth";
import { Layout } from "../components/layout";
import { apiRequest } from "../lib/queryClient";
import { toast } from "../hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Home, Trophy, Clock } from "lucide-react";

const CARDS = [
  { id: "printf",   front: "printf()", back: "Prints formatted output to stdout", emoji: "🖨️" },
  { id: "malloc",   front: "malloc()", back: "Allocates memory on the heap", emoji: "🧠" },
  { id: "pointer",  front: "int *ptr", back: "A variable storing a memory address", emoji: "👆" },
  { id: "struct",   front: "struct", back: "Groups related variables into a custom type", emoji: "📦" },
  { id: "for",      front: "for loop", back: "Repeats code a specified number of times", emoji: "🔁" },
  { id: "class",    front: "class", back: "Blueprint for creating objects in C++", emoji: "🏗️" },
  { id: "nullptr",  front: "nullptr", back: "C++11 null pointer constant", emoji: "∅" },
  { id: "template", front: "template<T>", back: "Generic programming in C++", emoji: "🧬" },
];

interface Card { uid: string; id: string; front: string; back: string; emoji: string; }

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildDeck(): Card[] {
  return shuffle([...CARDS, ...CARDS].map((c, i) => ({ ...c, uid: `${c.id}-${i}` })));
}

export default function MemoryGame() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [deck, setDeck] = useState<Card[]>(buildDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [started, setStarted] = useState(false);

  // Timer
  useEffect(() => {
    if (!started || gameOver) return;
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [started, gameOver]);

  // Check for win
  useEffect(() => {
    if (matched.length === CARDS.length && started) {
      setGameOver(true);
      awardXP();
    }
  }, [matched]);

  const awardMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/mini-games/1/complete"),
    onSuccess: async (res) => {
      const data = await res.json();
      qc.setQueryData(["/api/user"], data.user);
      toast({ title: "🎉 Memory Master!", description: `+20 XP earned!`, variant: "success" });
    },
  });

  const awardXP = useCallback(() => {
    if (user) awardMutation.mutate();
  }, [user]);

  const flip = (uid: string) => {
    if (isChecking || flipped.includes(uid) || matched.some(id => deck.find(c => c.uid === uid)?.id === id)) return;
    if (!started) setStarted(true);

    const newFlipped = [...flipped, uid];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setIsChecking(true);
      setMoves(m => m + 1);
      const [a, b] = newFlipped.map(uid => deck.find(c => c.uid === uid)!);
      if (a.id === b.id) {
        setMatched(prev => [...prev, a.id]);
        setFlipped([]);
        setIsChecking(false);
      } else {
        setTimeout(() => { setFlipped([]); setIsChecking(false); }, 900);
      }
    }
  };

  const reset = () => {
    setDeck(buildDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setGameOver(false);
    setStarted(false);
  };

  const isCardFlipped = (c: Card) => flipped.includes(c.uid) || matched.includes(c.id);

  const fmt = (s: number) => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link href="/mini-games">
              <button className="btn-ghost flex items-center gap-1 text-sm">
                <Home className="w-4 h-4" /> Games
              </button>
            </Link>
            <span style={{ color: "var(--text-muted)" }}>/</span>
            <h1 className="font-display font-bold text-lg">🧠 Memory Match</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-xl text-sm font-mono">
              <Clock className="w-3.5 h-3.5" style={{ color: "var(--brand-light)" }} />
              {fmt(seconds)}
            </div>
            <div className="glass px-3 py-1.5 rounded-xl text-sm font-mono">
              {moves} moves
            </div>
            <button onClick={reset} className="btn-ghost p-2 rounded-xl">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-6">
          <div className="progress-track flex-1">
            <motion.div className="progress-fill" animate={{ width: `${(matched.length / CARDS.length) * 100}%` }} />
          </div>
          <span className="text-sm font-mono shrink-0" style={{ color: "var(--text-muted)" }}>
            {matched.length}/{CARDS.length} matched
          </span>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-4 gap-3">
          {deck.map(card => {
            const isFlipped = isCardFlipped(card);
            const isMatched = matched.includes(card.id);
            return (
              <motion.div
                key={card.uid}
                onClick={() => flip(card.uid)}
                whileTap={{ scale: 0.95 }}
                style={{ perspective: 600 }}
                className="cursor-pointer"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.35, type: "tween" }}
                  style={{ transformStyle: "preserve-3d", position: "relative", height: "100px" }}
                >
                  {/* Back */}
                  <div className="absolute inset-0 rounded-2xl flex items-center justify-center"
                    style={{
                      backfaceVisibility: "hidden",
                      background: isMatched ? "rgba(16,185,129,0.15)" : "var(--bg-2)",
                      border: `1px solid ${isMatched ? "rgba(16,185,129,0.3)" : "var(--border)"}`,
                    }}>
                    <div className="text-2xl select-none">❓</div>
                  </div>

                  {/* Front */}
                  <div className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-2 text-center"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      background: isMatched ? "rgba(16,185,129,0.15)" : "rgba(99,102,241,0.12)",
                      border: `1px solid ${isMatched ? "rgba(16,185,129,0.35)" : "rgba(99,102,241,0.3)"}`,
                    }}>
                    <div className="text-xl mb-1 select-none">{card.emoji}</div>
                    <p className="text-xs font-mono font-bold leading-tight select-none"
                      style={{ color: isMatched ? "#34d399" : "var(--brand-light)" }}>
                      {card.front}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Game Over Overlay */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-50 flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="glass p-8 rounded-3xl text-center max-w-sm mx-4"
                style={{ border: "1px solid rgba(99,102,241,0.3)" }}
              >
                <div className="text-6xl mb-4">🏆</div>
                <h2 className="text-2xl font-display font-bold mb-2">You Won!</h2>
                <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
                  Completed in <strong className="font-mono">{fmt(seconds)}</strong> with <strong>{moves} moves</strong>
                </p>
                <div className="flex gap-3 justify-center">
                  <button onClick={reset} className="btn-primary flex items-center gap-2">
                    <RotateCcw className="w-4 h-4" /> Play Again
                  </button>
                  <Link href="/mini-games">
                    <button className="btn-ghost">Back to Games</button>
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
