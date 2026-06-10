import { useState, useCallback } from "react";

interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error" | "warning";
  duration?: number;
}

let toastHandlers: ((toast: Toast) => void)[] = [];

export function addToastHandler(fn: (toast: Toast) => void) {
  toastHandlers.push(fn);
  return () => { toastHandlers = toastHandlers.filter(h => h !== fn); };
}

export function toast(options: Omit<Toast, "id">) {
  const id = Math.random().toString(36).slice(2);
  toastHandlers.forEach(h => h({ ...options, id }));
}

export function useToast() {
  return { toast };
}
