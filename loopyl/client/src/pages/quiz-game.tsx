import { useState } from "react";
import { Link } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../hooks/use-auth";
import { Layout } from "../components/layout";
import { apiRequest } from "../lib/queryClient";
import { toast } from "../hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Home, RotateCcw, CheckCircle, XCircle, ChevronRight } from "lucide-react";

const QUESTIONS = [
  {
    id: 1, question: "What does `printf` stand for?",
    options: ["Print Formatted", "Print Function", "Pointer Reference", "Process Format"],
    answer: 0, explanation: "`printf` stands for 'print formatted' — it outputs formatted text to stdout."
  },
  {
    id: 2, question: "Which operator is used to get the address of a variable in C?",
    options: ["*", "&", "#", "@"],
    answer: 1, explanation: "The `&` (address-of) operator returns the memory address of a variable."
  },
  {
    id: 3, question: "What is the correct way to declare a pointer to int in C?",
    options: ["int ptr;", "int &ptr;", "int *ptr;", "ptr int;"],
    answer: 2, explanation: "`int *ptr;` declares a pointer to an integer. The `*` indicates it's a pointer type."
  },
  {
    id: 4, question: "Which function frees dynamically allocated memory in C?",
    options: ["delete()", "free()", "release()", "destroy()"],
    answer: 1, explanation: "`free()` releases memory allocated by `malloc()`, `calloc()`, or `realloc()` back to the heap."
  },
  {
    id: 5, question: "In C++, which keyword is used to define a class?",
    options: ["struct", "object", "class", "type"],
    answer: 2, explanation: "`class` defines a new type with members that are `private` by default (unlike `struct` where members are `public` by default)."
  },
  {
    id: 6, question: "What does `sizeof(int)` typically return on a 64-bit system?",
    options: ["2", "4", "8", "16"],
    answer: 1, explanation: "`sizeof(int)` returns 4 bytes on most 32-bit and 64-bit systems. The pointer size is 8 bytes on 64-bit, but `int` remains 4."
  },
  {
    id: 7, question: "What is the output of: `printf(\"%d\", 10 % 3);`",
    options: ["3", "1", "0", "33"],
    answer: 1, explanation: "The `%` modulo operator returns the remainder. 10 divided by 3 is 3 with remainder 1."
  },
  {
    id: 8, question: "Which C++ feature allows a function to have the same name with different parameters?",
    options: ["Overriding", "Overloading", "Polymorphism", "Templates"],
    answer: 1, explanation: "Function **overloading** allows multiple functions with the same name but different parameter types or counts."
  },
  {
    id: 9, question: "What does `NULL` represent in C?",
    options: ["Zero integer", "Empty string", "Null pointer (address 0)", "False boolean"],
    answer: 2, explanation: "`NULL` is a null pointer constant, representing an address of 0, indicating the pointer doesn't point to valid memory."
  },
  {
    id: 10, question: "Which loop always executes its body at least once?",
    options: ["for loop", "while loop", "do-while loop", "foreach loop"],
    answer: 2, explanation: "The `do-while` loop checks its condition **after** executing the body, guaranteeing at least one execution."
  },
];

export default function QuizGame() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<number[]>([]);
  const [gameOver, setGameOver] = useState(false);

  const awardMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/mini-games/2/complete"),
    onSuccess: async (res) => {
      const data = await res.json();
      qc.setQueryData(["/api/user"], data.user);
      toast({ title: "Quiz Complete! 🎉", description: `+20 XP earned!`, variant: "success" });
    },
  });

  const q = QUESTIONS[current];
  const totalQ = QUESTIONS.length;

  const select = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.answer) {
      setScore(s => s + 1);
    } else {
      setWrongAnswers(prev => [...prev, current]);
    }
  };

  const next = () => {
    if (current === totalQ - 1) {
      setGameOver(true);
      if (user) awardMutation.mutate();
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const reset = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setWrongAnswers([]);
    setGameOver(false);
  };

  const grade = () => {
    const pct = (score / totalQ) * 100;
    if (pct >= 90) return { label: "Perfect!", emoji: "🏆", color: "#fbbf24" };
    if (pct >= 70) return { label: "Great Job!", emoji: "🎉", color: "#34d399" };
    if (pct >= 50) return { label: "Keep Practicing!", emoji: "💪", color: "#818cf8" };
    return { label: "Study More!", emoji: "📚", color: "#f87171" };
  };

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
            <h1 className="font-display font-bold text-lg">❓ Code Quiz</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="glass px-3 py-1.5 rounded-xl text-sm font-mono">
              {score}/{current + (answered ? 1 : 0)} ✓
            </span>
            <button onClick={reset} className="btn-ghost p-2 rounded-xl">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-1 mb-8">
          {QUESTIONS.map((_, i) => (
            <div key={i} className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-3)" }}>
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: i < current ? "100%" : i === current && answered ? "100%" : "0%" }}
                style={{
                  background: i < current
                    ? (wrongAnswers.includes(i) ? "#ef4444" : "#10b981")
                    : i === current && answered
                    ? (selected === q.answer ? "#10b981" : "#ef4444")
                    : "var(--brand)"
                }}
                transition={{ duration: 0.4 }}
              />
            </div>
          ))}
        </div>

        {!gameOver ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              {/* Question */}
              <div className="glass p-6 rounded-2xl mb-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-2 py-1 rounded-full" style={{ background: "var(--bg-3)", color: "var(--text-muted)" }}>
                    Question {current + 1} of {totalQ}
                  </span>
                  <span className="xp-badge">+20 XP on completion</span>
                </div>
                <h2 className="text-xl font-display font-bold leading-relaxed">{q.question}</h2>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-5">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.answer;
                  const isSelected = i === selected;
                  const showResult = answered;

                  let bg = "var(--bg-2)";
                  let border = "var(--border)";
                  let textColor = "var(--text-primary)";

                  if (showResult) {
                    if (isCorrect) { bg = "rgba(16,185,129,0.12)"; border = "rgba(16,185,129,0.4)"; textColor = "#34d399"; }
                    else if (isSelected && !isCorrect) { bg = "rgba(239,68,68,0.12)"; border = "rgba(239,68,68,0.4)"; textColor = "#f87171"; }
                    else { bg = "var(--bg-2)"; border = "var(--border)"; textColor = "var(--text-muted)"; }
                  }

                  return (
                    <motion.button
                      key={i}
                      onClick={() => select(i)}
                      whileHover={!answered ? { x: 4 } : {}}
                      whileTap={!answered ? { scale: 0.98 } : {}}
                      className="w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center gap-3"
                      style={{ background: bg, border: `1px solid ${border}`, color: textColor, cursor: answered ? "default" : "pointer" }}
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
                        style={{ background: showResult && isCorrect ? "rgba(16,185,129,0.2)" : "var(--bg-3)" }}>
                        {showResult && isCorrect ? <CheckCircle className="w-4 h-4 text-emerald-400" />
                          : showResult && isSelected ? <XCircle className="w-4 h-4 text-red-400" />
                          : <span className="font-mono">{String.fromCharCode(65 + i)}</span>}
                      </div>
                      <span className="font-medium text-sm">{opt}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {answered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="glass p-4 rounded-2xl mb-5 overflow-hidden"
                    style={{ borderColor: selected === q.answer ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)" }}
                  >
                    <p className="text-sm font-semibold mb-1" style={{ color: selected === q.answer ? "#34d399" : "#f87171" }}>
                      {selected === q.answer ? "✅ Correct!" : "❌ Incorrect"}
                    </p>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{q.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {answered && (
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={next}
                  className="btn-primary w-full py-3 text-base"
                >
                  {current === totalQ - 1 ? "See Results 🏆" : "Next Question"} <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          /* Results Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass p-8 rounded-3xl text-center"
            style={{ border: "1px solid rgba(99,102,241,0.25)" }}
          >
            <div className="text-6xl mb-4">{grade().emoji}</div>
            <h2 className="text-3xl font-display font-bold mb-2" style={{ color: grade().color }}>{grade().label}</h2>
            <p className="text-lg mb-6" style={{ color: "var(--text-secondary)" }}>
              You scored <strong style={{ color: grade().color }}>{score}/{totalQ}</strong> ({Math.round((score/totalQ)*100)}%)
            </p>

            {/* Score breakdown */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="glass p-4 rounded-2xl">
                <p className="text-2xl font-display font-bold text-emerald-400">{score}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Correct</p>
              </div>
              <div className="glass p-4 rounded-2xl">
                <p className="text-2xl font-display font-bold text-red-400">{totalQ - score}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Wrong</p>
              </div>
              <div className="glass p-4 rounded-2xl">
                <p className="text-2xl font-display font-bold" style={{ color: "var(--brand-light)" }}>+20</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>XP Earned</p>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <button onClick={reset} className="btn-primary flex items-center gap-2">
                <RotateCcw className="w-4 h-4" /> Try Again
              </button>
              <Link href="/mini-games">
                <button className="btn-ghost">Back to Games</button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
