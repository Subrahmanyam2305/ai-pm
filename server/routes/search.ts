import { Hono } from "hono";
import { gbrainSearch, gbrainQuery } from "../gbrain-client";
import { loadAllPages } from "../../scripts/storage";

export const searchRoutes = new Hono();

searchRoutes.get("/", async (c) => {
  const query = c.req.query("q") || "";
  const mode = c.req.query("mode") || "hybrid";
  if (!query) return c.json([]);

  // Try GBrain keyword search (fast, doesn't hold PGLite lock long)
  const gbrainResults = gbrainSearch(query);

  if (gbrainResults.length > 0) {
    return c.json(
      gbrainResults.map((r) => ({
        slug: r.slug,
        type: r.slug.split("-")[0],
        title: r.excerpt.replace(/^#\s*/, "").split("\n")[0],
        excerpt: r.excerpt,
        score: r.score,
        source: "gbrain",
      }))
    );
  }

  // Fallback to local text search
  const pages = await loadAllPages();
  const lowerQ = query.toLowerCase();
  const results = pages
    .filter(
      (p) =>
        p.title.toLowerCase().includes(lowerQ) ||
        p.body.toLowerCase().includes(lowerQ)
    )
    .slice(0, 20)
    .map((p) => ({
      slug: p.slug,
      type: p.type,
      title: p.title,
      excerpt: p.body.slice(0, 150),
      score: p.title.toLowerCase().includes(lowerQ) ? 1.0 : 0.5,
      source: "local",
    }));

  return c.json(results);
});

searchRoutes.get("/stats", (c) => {
  const { gbrainStats } = require("../gbrain-client");
  return c.json(gbrainStats());
});
