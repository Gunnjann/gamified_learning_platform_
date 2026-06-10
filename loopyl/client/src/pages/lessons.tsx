import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../hooks/use-auth";
import { Layout } from "../components/layout";
import { apiRequest } from "../lib/queryClient";
import { toast } from "../hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Check, Lock, BookOpen, Zap } from "lucide-react";

export default function Lessons() {
  const [, params] = useRoute("/lessons/:pathId");
  const pathId = parseInt(params?.pathId || "1");
  const { user } = useAuth();
  const qc = useQueryClient();
  const [activeLesson, setActiveLesson] = useState<number | null>(null);

  const { data: path } = useQuery<any>({ queryKey: [`/api/learning-paths/${pathId}`] });
  const { data: lessons, isLoading } = useQuery<any[]>({
    queryKey: [`/api/learning-paths/${pathId}/lessons`],
  });
  const { data: progress } = useQuery<any[]>({
    queryKey: [`/api/users/${user?.id}/progress/${pathId}`],
    enabled: !!user,
  });

  const completeMutation = useMutation({
    mutationFn: async (lessonId: number) => {
      const res = await apiRequest("POST", `/api/users/${user?.id}/progress`, {
        pathId, lessonId, completed: true,
      });
      return res.json();
    },
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: [`/api/users/${user?.id}/progress/${pathId}`] });
      qc.invalidateQueries({ queryKey: [`/api/users/${user?.id}/progress`] });
      qc.setQueryData(["/api/user"], data.user);
      const lesson = lessons?.find(l => l.id === activeLesson);
      toast({ title: "Lesson Complete! 🎉", description: `+${lesson?.xpReward || 0} XP earned`, variant: "success" });
    },
  });

  const isCompleted = (lessonId: number) => progress?.some(p => p.lessonId === lessonId && p.completed);

  const currentLesson = lessons?.find(l => l.id === activeLesson) || lessons?.[0];

  // Markdown-like render (simplified)
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("# ")) return <h1 key={i} className="text-2xl font-display font-bold mb-4 mt-2">{line.slice(2)}</h1>;
      if (line.startsWith("## ")) return <h2 key={i} className="text-lg font-display font-semibold mb-3 mt-5" style={{ color: "var(--brand-light)" }}>{line.slice(3)}</h2>;
      if (line.startsWith("```")) return null;
      if (line.startsWith("- ")) return <li key={i} className="ml-4 mb-1 text-sm" style={{ color: "var(--text-secondary)" }}>{line.slice(2)}</li>;
      if (line.startsWith("⚠️")) return <div key={i} className="p-3 my-3 rounded-xl text-sm border border-yellow-500/20 bg-yellow-500/10 text-yellow-400">{line}</div>;
      if (line.trim() === "") return <div key={i} className="h-2" />;
      return <p key={i} className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>{line}</p>;
    });
  };

  // Extract code blocks
  const extractCode = (content: string) => {
    const blocks: string[] = [];
    const regex = /```[\w]*\n([\s\S]*?)```/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
      blocks.push(match[1].trim());
    }
    return blocks;
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Lesson List Sidebar */}
        <div className="lg:w-72 shrink-0">
          {path && (
            <div className="glass p-4 rounded-2xl mb-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{path.icon}</span>
                <div>
                  <h2 className="font-display font-bold text-sm">{path.title}</h2>
                  <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{path.totalLessons} lessons</p>
                </div>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{
                  width: `${Math.round(((progress?.filter(p => p.completed).length || 0) / (path.totalLessons || 1)) * 100)}%`
                }} />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            {isLoading ? (
              Array(6).fill(0).map((_, i) => <div key={i} className="h-14 rounded-xl shimmer" />)
            ) : (
              lessons?.map((lesson: any, i: number) => {
                const done = isCompleted(lesson.id);
                const isActive = (activeLesson || lessons[0]?.id) === lesson.id;
                return (
                  <motion.button
                    key={lesson.id}
                    onClick={() => setActiveLesson(lesson.id)}
                    whileHover={{ x: 2 }}
                    className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center gap-3 ${
                      isActive ? "nav-item-active" : "hover:bg-white/5"
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                      done ? "bg-emerald-500/20 text-emerald-400" : isActive ? "bg-brand-500/20" : "bg-white/5"
                    }`} style={isActive && !done ? { color: "var(--brand-light)" } : {}}>
                      {done ? <Check className="w-3.5 h-3.5" /> : <span className="font-mono font-bold">{i + 1}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{lesson.title}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>+{lesson.xpReward} XP</span>
                        {lesson.type === "practice" && <span className="text-xs text-orange-400">practice</span>}
                      </div>
                    </div>
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        {/* Lesson Content */}
        <div className="flex-1 min-w-0">
          {currentLesson ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLesson.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="glass p-6 rounded-2xl mb-4">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs font-mono mb-1" style={{ color: "var(--text-muted)" }}>
                        Lesson {lessons?.findIndex(l => l.id === currentLesson.id)! + 1} of {lessons?.length}
                      </p>
                      <h1 className="text-2xl font-display font-bold mb-1">{currentLesson.title}</h1>
                      <p style={{ color: "var(--text-secondary)" }}>{currentLesson.description}</p>
                    </div>
                    <span className="xp-badge shrink-0">+{currentLesson.xpReward} XP</span>
                  </div>

                  {/* Prose content */}
                  <div className="prose-dark">
                    {renderContent(currentLesson.content)}
                  </div>
                </div>

                {/* Code blocks */}
                {extractCode(currentLesson.content).map((code, i) => (
                  <div key={i} className="code-block mb-4">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/60" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                        <div className="w-3 h-3 rounded-full bg-green-500/60" />
                      </div>
                      <span className="text-xs font-mono ml-1" style={{ color: "var(--text-muted)" }}>
                        {currentLesson.category === "C++" ? "example.cpp" : "example.c"}
                      </span>
                    </div>
                    <pre className="overflow-x-auto scrollbar-hide">
                      <code style={{ color: "#a9b1d6", fontSize: "0.8rem", lineHeight: "1.7" }}>{code}</code>
                    </pre>
                  </div>
                ))}

                {/* Actions */}
                <div className="flex items-center justify-between gap-4 mt-6">
                  <button
                    className="btn-ghost flex items-center gap-2"
                    onClick={() => {
                      const idx = lessons?.findIndex(l => l.id === currentLesson.id) || 0;
                      if (idx > 0) setActiveLesson(lessons![idx - 1].id);
                    }}
                    disabled={lessons?.findIndex(l => l.id === currentLesson.id) === 0}
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>

                  {isCompleted(currentLesson.id) ? (
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                      <Check className="w-5 h-5" /> Completed
                    </div>
                  ) : (
                    <button
                      className="btn-primary"
                      onClick={() => completeMutation.mutate(currentLesson.id)}
                      disabled={completeMutation.isPending}
                    >
                      {completeMutation.isPending ? "Saving…" : (
                        <><Zap className="w-4 h-4" /> Mark Complete</>
                      )}
                    </button>
                  )}

                  <button
                    className="btn-ghost flex items-center gap-2"
                    onClick={() => {
                      const idx = lessons?.findIndex(l => l.id === currentLesson.id) || 0;
                      if (idx < (lessons?.length || 0) - 1) setActiveLesson(lessons![idx + 1].id);
                    }}
                    disabled={lessons?.findIndex(l => l.id === currentLesson.id) === (lessons?.length || 0) - 1}
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="glass rounded-2xl p-12 text-center">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p style={{ color: "var(--text-muted)" }}>Select a lesson to get started</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
