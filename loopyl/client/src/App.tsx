import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { AuthProvider } from "./hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";
import { ToastProvider } from "./components/ui/toast-provider";

// Pages
import AuthPage from "./pages/auth-page";
import Dashboard from "./pages/dashboard";
import LearningPaths from "./pages/learning-paths";
import Lessons from "./pages/lessons";
import Practice from "./pages/practice";
import MiniGames from "./pages/mini-games";
import MemoryGame from "./pages/memory-game";
import QuizGame from "./pages/quiz-game";
import Achievements from "./pages/achievements";
import Leaderboard from "./pages/leaderboard";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/auth" component={AuthPage} />
      <ProtectedRoute path="/" component={Dashboard} />
      <ProtectedRoute path="/dashboard" component={Dashboard} />
      <ProtectedRoute path="/learning-paths" component={LearningPaths} />
      <ProtectedRoute path="/lessons/:pathId" component={Lessons} />
      <ProtectedRoute path="/practice" component={Practice} />
      <ProtectedRoute path="/practice/:challengeId" component={Practice} />
      <ProtectedRoute path="/mini-games" component={MiniGames} />
      <ProtectedRoute path="/mini-games/memory" component={MemoryGame} />
      <ProtectedRoute path="/mini-games/quiz" component={QuizGame} />
      <ProtectedRoute path="/achievements" component={Achievements} />
      <ProtectedRoute path="/leaderboard" component={Leaderboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider />
        <Router />
      </AuthProvider>
    </QueryClientProvider>
  );
}
