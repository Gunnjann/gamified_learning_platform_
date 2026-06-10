import { useAuth } from "../hooks/use-auth";
import { Redirect } from "wouter";
import { Loader2 } from "lucide-react";

export function ProtectedRoute({ component: Component, path }: { component: React.ComponentType; path: string }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-0)" }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl avatar flex items-center justify-center text-xl" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
            🔵
          </div>
          <Loader2 className="w-5 h-5 animate-spin" style={{ color: "var(--brand)" }} />
        </div>
      </div>
    );
  }

  if (!user) return <Redirect to="/auth" />;
  return <Component />;
}
