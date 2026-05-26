import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";
import routes from "./routes";

const app = express();
const PORT = process.env.PORT ?? 3001;

// ── Global Middleware ─────────────────────────────────────────────────────────

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

// Clerk processes the Authorization header and makes auth state available
// to getAuth(req) in downstream middleware — does NOT block unauthenticated requests.
app.use(clerkMiddleware());

// ── Routes ────────────────────────────────────────────────────────────────────

app.use("/api", routes);

// ── Health Check ──────────────────────────────────────────────────────────────

app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── 404 Handler ───────────────────────────────────────────────────────────────

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found." });
});

// ── Global Error Handler ──────────────────────────────────────────────────────

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next: express.NextFunction
  ) => {
    console.error("[Unhandled Error]", err);
    res.status(500).json({ error: "Internal server error." });
  }
);

// ── Start ─────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`🚀 SyncForge server running at http://localhost:${PORT}`);
});

export default app;
