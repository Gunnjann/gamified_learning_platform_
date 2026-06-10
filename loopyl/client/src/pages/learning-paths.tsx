import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useAuth } from "../hooks/use-auth";
import { Layout } from "../components/layout";
import { motion } from "framer-motion";
import { difficultyColor } from "../lib/utils";
import { BookOpen, ChevronRight, Lock } from "lucide-react";

export default function LearningPaths() {
  const { user } = useAuth();
  const { data: paths, isLoading } = useQuery<any[]>({ queryKey: ["/api/learning-paths"] });
  const { data: allProgress } = useQuery<any[]>({
    queryKey: [`/api/users/${user?.id}/progress`],
    enabled: !!user,
  });

  const pathProgress = (pathId: number, total: number) => {
    const done = allProgress?.filter(p => p.pathId === pathId && p.completed).length || 0;
    return { done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  };

  return (
    <Layout title="Learning Paths" subtitle="Choose your adventure — from C basics to advanced C++ mastery">
      {/* Category Filter */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {["All", "C", "C++", "Beginner", "Intermediate", "Advanced"].map(f => (
          <button key={f} className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
            style={{ borderColor: "var(--border)", color: "var(--text-secondary)", background: "var(--bg-2)" }}>
            {f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1,2,3,4].map(i => (
            <div key={i} className="glass rounded-2xl p-6 h-48 shimmer" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {(paths || []).map((path: any, i: number) => {
            const { done, pct } = pathProgress(path.id, path.totalLessons);
            const isLocked = path.difficulty === "Advanced" && !user;

            return (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -3 }}
                className="relative overflow-hidden rounded-2xl cursor-pointer group"
                style={{ background: "var(--bg-2)", border: `1px solid ${path.iconColor}20` }}
              >
                {/* Top accent bar */}
                <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${path.iconColor}, ${path.iconColor}50)` }} />

                <Link href={`/lessons/${path.id}`}>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                          style={{ background: `${path.iconColor}15`, border: `1px solid ${path.iconColor}25` }}>
                          {path.icon}
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-lg leading-tight mb-1">{path.title}</h3>
                          <div className="flex gap-2 flex-wrap">
                            <span className={difficultyColor(path.difficulty)}>{path.difficulty}</span>
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono"
                              style={{ background: "var(--bg-3)", color: "var(--text-muted)" }}>
                              {path.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: path.iconColor }} />
                    </div>

                    <p className="text-sm mb-4 line-clamp-2" style={{ color: "var(--text-secondary)" }}>{path.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(path.tags || []).slice(0, 4).map((tag: string) => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full font-mono"
                          style={{ background: "var(--bg-3)", color: "var(--text-muted)" }}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                          {done}/{path.totalLessons} lessons
                        </span>
                        <span className="text-xs font-bold" style={{ color: path.iconColor }}>{pct}%</span>
                      </div>
                      <div className="progress-track">
                        <motion.div
                          className="h-full rounded-full transition-all duration-700"
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                          style={{ background: `linear-gradient(90deg, ${path.iconColor}, ${path.iconColor}80)` }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </Layout>
  );
}
