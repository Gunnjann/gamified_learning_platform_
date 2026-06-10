import { QueryClient } from "@tanstack/react-query";

async function throwOnError(res: Response) {
  if (!res.ok) {
    let msg = res.statusText;
    try {
      const body = await res.json();
      msg = body.message || msg;
    } catch {}
    throw new Error(msg);
  }
  return res;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const url = Array.isArray(queryKey)
          ? queryKey.filter(k => k !== null && k !== undefined).join("/").replace(/\/+/g, "/")
          : String(queryKey);
        const res = await fetch(url.startsWith("/") ? url : `/${url}`);
        await throwOnError(res);
        return res.json();
      },
      staleTime: 30_000,
      retry: 1,
    },
    mutations: {
      retry: 0,
    },
  },
});

export async function apiRequest(method: string, url: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
  });
  await throwOnError(res);
  return res;
}
