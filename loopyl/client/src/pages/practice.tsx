import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "../components/layout";
import { motion, AnimatePresence } from "framer-motion";
import { difficultyColor } from "../lib/utils";
import { Code2, ChevronRight, Lightbulb, X, Filter } from "lucide-react";

export default function Practice() {
  const [, params] = useRoute("/practice/:challengeId");
  const challengeId = params?.challengeId ? parseInt(params.challengeId) : null;
  const [selected, setSelected] = useState<number | null>(challengeId);
  const [showHint, setShowHint] = useState(false);
  const [code, setCode] = useState("");
  const [filterDiff, setFilterDiff] = useState("All");

  const { data: challenges, isLoading } = useQuery<any[]>({ queryKey: ["/api/coding-challenges"] });

  const currentChallenge = challenges?.find(c => c.id === selected) || (challengeId ? undefined : challenges?.[0]);
  const filtered = filterDiff === "All" ? challenges : challenges?.filter(c => c.difficulty === filterDiff);

  const selectChallenge = (c: any) => {
    setSelected(c.id);
    setCode(c.starterCode);
    setShowHint(false);
  };

  // Init code when challenge loads
  if (currentChallenge && !code) setCode(currentChallenge.starterCode);

  return (
    <Layout title="Practice" subtitle="Sharpen your skills with real coding challenges">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Challenge List */}
        <div className="lg:w-72 shrink-0">
          <div className="flex gap-2 mb-4 flex-wrap">
            {["All", "Easy", "Medium", "Hard"].map(d => (
              <button
                key={d}
                onClick={() => setFilterDiff(d)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                  filterDiff === d ? "text-white" : ""
                }`}
                style={filterDiff === d
                  ? { background: "linear-gradient(135deg,#6366f1,#4f46e5)" }
                  : { background: "var(--bg-3)", color: "var(--text-muted)" }
                }
              >
                {d}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {isLoading ? (
              Array(5).fill(0).map((_, i) => <div key={i} className="h-16 rounded-xl shimmer" />)
            ) : (
              filtered?.map((c: any) => {
                const isActive = (selected || challenges?.[0]?.id) === c.id;
                return (
                  <motion.button
                    key={c.id}
                    onClick={() => selectChallenge(c)}
                    whileHover={{ x: 2 }}
                    className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${isActive ? "nav-item-active" : "hover:bg-white/5 glass"}`}
                  >
                    <p className="text-sm font-semibold mb-1">{c.title}</p>
                    <div className="flex items-center gap-2">
                      <span className={difficultyColor(c.difficulty)}>{c.difficulty}</span>
                      <span className="xp-badge">+{c.xpReward}</span>
                    </div>
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        {/* Code Editor */}
        {currentChallenge ? (
          <div className="flex-1 min-w-0 space-y-4">
            {/* Challenge Info */}
            <div className="glass p-5 rounded-2xl">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="text-xl font-display font-bold">{currentChallenge.title}</h2>
                <div className="flex gap-2 shrink-0">
                  <span className={difficultyColor(currentChallenge.difficulty)}>{currentChallenge.difficulty}</span>
                  <span className="xp-badge">+{currentChallenge.xpReward} XP</span>
                </div>
              </div>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{currentChallenge.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {currentChallenge.tags?.map((tag: string) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full font-mono"
                    style={{ background: "var(--bg-3)", color: "var(--text-muted)" }}>{tag}</span>
                ))}
              </div>
            </div>

            {/* Code Editor */}
            <div className="glass rounded-2xl overflow-hidden">
              {/* Editor Header */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{ borderColor: "var(--border)", background: "var(--bg-2)" }}>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
                    <div className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
                    <div className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
                  </div>
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                    {currentChallenge.category === "C++" ? "solution.cpp" : "solution.c"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: "var(--bg-3)", color: "var(--text-muted)" }}>
                    {currentChallenge.category}
                  </span>
                </div>
              </div>

              {/* Text Area Editor */}
              <textarea
                value={code}
                onChange={e => setCode(e.target.value)}
                className="w-full font-mono text-sm p-5 resize-none outline-none bg-transparent"
                style={{
                  color: "#a9b1d6",
                  background: "#0d0d10",
                  minHeight: "320px",
                  lineHeight: "1.7",
                  fontSize: "0.8rem",
                  border: "none",
                  caretColor: "var(--brand-light)",
                }}
                spellCheck={false}
              />
            </div>

            {/* Hint & Expected Output */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Hint */}
              <div className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="w-full flex items-center justify-between p-4 text-sm font-semibold transition-colors hover:bg-white/5"
                >
                  <span className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    Hint
                  </span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${showHint ? "rotate-90" : ""}`} style={{ color: "var(--text-muted)" }} />
                </button>
                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-sm" style={{ color: "var(--text-secondary)" }}>
                        💡 {currentChallenge.hint}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Expected Output */}
              <div className="glass rounded-2xl p-4">
                <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Code2 className="w-4 h-4" style={{ color: "var(--brand-light)" }} />
                  Expected Output
                </p>
                <pre className="text-xs font-mono" style={{ color: "#a9b1d6", whiteSpace: "pre-wrap" }}>
                  {currentChallenge.expectedOutput}
                </pre>
              </div>
            </div>

            {/* Note about running code */}
            <div className="glass p-4 rounded-2xl text-sm" style={{ color: "var(--text-muted)", borderColor: "rgba(99,102,241,0.2)" }}>
              💻 <strong style={{ color: "var(--text-secondary)" }}>To run your code:</strong> Copy it into an online compiler like{" "}
              <a href="https://godbolt.org" target="_blank" rel="noreferrer" className="underline" style={{ color: "var(--brand-light)" }}>Godbolt</a>,{" "}
              <a href="https://replit.com" target="_blank" rel="noreferrer" className="underline" style={{ color: "var(--brand-light)" }}>Replit</a>, or your local GCC/G++ setup.
            </div>
          </div>
        ) : (
          <div className="flex-1 glass rounded-2xl p-12 flex flex-col items-center justify-center text-center">
            <Code2 className="w-12 h-12 mb-4 opacity-30" />
            <p style={{ color: "var(--text-muted)" }}>Select a challenge to begin practicing</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
