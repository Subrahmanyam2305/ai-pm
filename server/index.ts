import { Hono } from "hono";
import { cors } from "hono/cors";
import { serveStatic } from "hono/bun";
import { boardRoutes } from "./routes/board";
import { ticketRoutes } from "./routes/tickets";
import { timelineRoutes } from "./routes/timeline";
import { generateRoutes } from "./routes/generate";
import { searchRoutes } from "./routes/search";
import { graphRoutes } from "./routes/graph";
import { reposRoutes } from "./routes/repos";

const app = new Hono();

app.use("/*", cors());

// API routes
app.route("/api/repos", reposRoutes);
app.route("/api/board", boardRoutes);
app.route("/api/tickets", ticketRoutes);
app.route("/api/timeline", timelineRoutes);
app.route("/api/generate", generateRoutes);
app.route("/api/search", searchRoutes);
app.route("/api/graph", graphRoutes);

// Health check
app.get("/api/health", (c) => c.json({ status: "ok", ts: Date.now() }));

// Static frontend
app.use("/*", serveStatic({ root: "./frontend/dist" }));
app.get("/*", serveStatic({ path: "./frontend/dist/index.html" }));

const port = Number(process.env.PORT) || 3456;
console.log(`[ai-pm] Server running at http://localhost:${port}`);

export default {
  port,
  fetch: app.fetch,
};
