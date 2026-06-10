import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { registerRoutes } from "./routes";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Request logging middleware
app.use((req, _res, next) => {
  const start = Date.now();
  next();
  // Only log API routes in development
  if (req.path.startsWith("/api") && process.env.NODE_ENV !== "production") {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} (${duration}ms)`);
  }
});

(async () => {
  const server = await registerRoutes(app);

  // Serve static files in production
  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve(__dirname, "public");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    // In development, Vite serves the frontend
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
      root: path.resolve(__dirname, "../client"),
    });
    app.use(vite.middlewares);
  }

  const PORT = parseInt(process.env.PORT || "5000", 10);
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`\n🚀 LoopyL server running at http://localhost:${PORT}\n`);
  });
})();
