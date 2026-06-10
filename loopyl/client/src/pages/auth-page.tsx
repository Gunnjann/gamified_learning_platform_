import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth, registerSchema } from "../hooks/use-auth";
import { Loader2, Code2, Zap, Trophy, Flame, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const loginSchema = z.object({
  username: z.string().min(1, "Required"),
  password: z.string().min(1, "Required"),
});

type LoginData = z.infer<typeof loginSchema>;
type RegisterData = z.infer<typeof registerSchema>;

const features = [
  { icon: "🎯", title: "Structured Learning", desc: "Progressive lessons from beginner to advanced C and C++" },
  { icon: "⚔️", title: "Coding Challenges", desc: "Sharpen skills with real programming problems" },
  { icon: "🎮", title: "Mini Games", desc: "Reinforce knowledge through interactive games" },
  { icon: "🏆", title: "Achievements & XP", desc: "Gamified progress system that keeps you motivated" },
];

export default function AuthPage() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [, navigate] = useLocation();
  const { user, loginMutation, registerMutation, isLoading } = useAuth();

  const loginForm = useForm<LoginData>({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm<RegisterData>({ resolver: zodResolver(registerSchema) });

  useEffect(() => { if (user) navigate("/dashboard"); }, [user]);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-0)" }}>
      <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--brand)" }} />
    </div>
  );

  const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>{label}</label>
      {children}
      {error && <p className="text-xs mt-1 text-red-400">{error}</p>}
    </div>
  );

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm font-mono transition-all duration-200 outline-none"
    + " border focus:ring-0";

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg-0)" }}>
      {/* Left: Hero Panel */}
      <div
        className="hidden lg:flex flex-col justify-between flex-1 p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #0e0e1a 0%, #12121f 100%)", borderRight: "1px solid var(--border)" }}
      >
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shadow-xl"
            style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>🔵</div>
          <div>
            <p className="text-2xl font-display font-bold gradient-text">LoopyL</p>
            <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>Master C & C++</p>
          </div>
        </div>

        {/* Hero text */}
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <h1 className="text-5xl font-display font-bold leading-tight mb-4">
              Learn to code<br />
              <span className="gradient-text">like a game.</span>
            </h1>
            <p className="text-lg mb-10" style={{ color: "var(--text-secondary)" }}>
              The most engaging way to master C and C++ — with lessons, challenges, and rewards.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
                className="glass p-4 rounded-2xl"
              >
                <div className="text-2xl mb-2">{f.icon}</div>
                <p className="text-sm font-semibold mb-0.5 font-display">{f.title}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-8 relative z-10">
          {[["500+", "Learners"], ["12", "Courses"], ["50+", "Challenges"]].map(([n, l]) => (
            <div key={l}>
              <p className="text-2xl font-display font-bold gradient-text">{n}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Auth Form */}
      <div className="flex-1 lg:max-w-md flex items-center justify-center p-6 lg:p-12">
        <motion.div
          className="w-full"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>🔵</div>
            <span className="text-xl font-display font-bold gradient-text">LoopyL</span>
          </div>

          {/* Tabs */}
          <div className="flex rounded-2xl p-1 mb-8" style={{ background: "var(--bg-2)" }}>
            {(["login", "register"] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold font-display transition-all duration-200 ${
                  tab === t ? "text-white shadow-lg" : ""
                }`}
                style={tab === t ? { background: "linear-gradient(135deg,#6366f1,#4f46e5)" } : { color: "var(--text-muted)" }}
              >
                {t === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === "login" ? (
              <motion.form
                key="login"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                onSubmit={loginForm.handleSubmit(d => loginMutation.mutate(d))}
                className="space-y-4"
              >
                <div>
                  <h2 className="text-2xl font-display font-bold mb-1">Welcome back</h2>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Continue your coding journey</p>
                </div>

                {loginMutation.error && (
                  <div className="p-3 rounded-xl text-sm text-red-400 bg-red-400/10 border border-red-400/20">
                    {loginMutation.error.message}
                  </div>
                )}

                <Field label="Username" error={loginForm.formState.errors.username?.message}>
                  <input className={inputClass} placeholder="your_username" {...loginForm.register("username")} />
                </Field>

                <Field label="Password" error={loginForm.formState.errors.password?.message}>
                  <div className="relative">
                    <input className={inputClass + " pr-10"} type={showPass ? "text" : "password"} placeholder="••••••••" {...loginForm.register("password")} />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </Field>

                <button type="submit" disabled={loginMutation.isPending} className="btn-primary w-full py-3 text-base mt-2">
                  {loginMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign In"}
                </button>

                <p className="text-center text-sm" style={{ color: "var(--text-muted)" }}>
                  Demo: <code className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: "var(--bg-3)" }}>alice_codes</code> / <code className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: "var(--bg-3)" }}>demo123</code>
                </p>
              </motion.form>
            ) : (
              <motion.form
                key="register"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={registerForm.handleSubmit(d => registerMutation.mutate(d))}
                className="space-y-4"
              >
                <div>
                  <h2 className="text-2xl font-display font-bold mb-1">Start for free</h2>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Join thousands of learners today</p>
                </div>

                {registerMutation.error && (
                  <div className="p-3 rounded-xl text-sm text-red-400 bg-red-400/10 border border-red-400/20">
                    {registerMutation.error.message}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <Field label="First Name" error={registerForm.formState.errors.firstName?.message}>
                    <input className={inputClass} placeholder="Alice" {...registerForm.register("firstName")} />
                  </Field>
                  <Field label="Username" error={registerForm.formState.errors.username?.message}>
                    <input className={inputClass} placeholder="alice_codes" {...registerForm.register("username")} />
                  </Field>
                </div>

                <Field label="Email" error={registerForm.formState.errors.email?.message}>
                  <input className={inputClass} type="email" placeholder="alice@example.com" {...registerForm.register("email")} />
                </Field>

                <Field label="Password" error={registerForm.formState.errors.password?.message}>
                  <div className="relative">
                    <input className={inputClass + " pr-10"} type={showPass ? "text" : "password"} placeholder="Min 6 characters" {...registerForm.register("password")} />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </Field>

                <Field label="Confirm Password" error={registerForm.formState.errors.confirmPassword?.message}>
                  <div className="relative">
                    <input className={inputClass + " pr-10"} type={showConfirm ? "text" : "password"} placeholder="Repeat password" {...registerForm.register("confirmPassword")} />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </Field>

                <button type="submit" disabled={registerMutation.isPending} className="btn-primary w-full py-3 text-base mt-2">
                  {registerMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Account — It's Free"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
