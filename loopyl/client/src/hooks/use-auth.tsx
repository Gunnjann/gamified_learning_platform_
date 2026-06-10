import { createContext, useContext, ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "../lib/queryClient";
import { useLocation } from "wouter";
import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(3, "At least 3 characters").max(20, "Max 20 characters"),
  firstName: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters"),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterData = z.infer<typeof registerSchema>;
type LoginData = { username: string; password: string };

interface AuthContextType {
  user: any;
  isLoading: boolean;
  loginMutation: ReturnType<typeof useMutation<any, Error, LoginData>>;
  registerMutation: ReturnType<typeof useMutation<any, Error, RegisterData>>;
  logoutMutation: ReturnType<typeof useMutation<any, Error, void>>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [, navigate] = useLocation();
  const qc = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/user"],
    retry: false,
    staleTime: Infinity,
  });

  const loginMutation = useMutation<any, Error, LoginData>({
    mutationFn: async (data) => {
      const res = await apiRequest("POST", "/api/login", data);
      return res.json();
    },
    onSuccess: (user) => {
      qc.setQueryData(["/api/user"], user);
      navigate("/dashboard");
    },
  });

  const registerMutation = useMutation<any, Error, RegisterData>({
    mutationFn: async (data) => {
      const res = await apiRequest("POST", "/api/register", data);
      return res.json();
    },
    onSuccess: (user) => {
      qc.setQueryData(["/api/user"], user);
      navigate("/dashboard");
    },
  });

  const logoutMutation = useMutation<any, Error, void>({
    mutationFn: async () => {
      await apiRequest("POST", "/api/logout");
    },
    onSuccess: () => {
      qc.setQueryData(["/api/user"], null);
      qc.clear();
      navigate("/auth");
    },
  });

  return (
    <AuthContext.Provider value={{ user, isLoading, loginMutation, registerMutation, logoutMutation }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
