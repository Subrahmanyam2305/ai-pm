import { Hono } from "hono";
import { readFileSync, readdirSync, existsSync } from "fs";
import { join } from "path";
import matter from "gray-matter";

export const graphRoutes = new Hono();

const LINKED_DIR = join(import.meta.dir, "..", "..", "data", "gbrain-linked");

interface GraphNode {
  slug: string;
  type: string;
  title?: string;
}

interface GraphEdge {
  from: string;
  to: string;
  type: string;
}

let cachedGraph: { nodes: GraphNode[]; edges: GraphEdge[] } | null = null;
let cacheTime = 0;

function buildGraphFromFiles(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  if (cachedGraph && Date.now() - cacheTime < 60_000) return cachedGraph;

  const nodes = new Map<string, GraphNode>();
  const edges: GraphEdge[] = [];
  const seen = new Set<string>();

  if (!existsSync(LINKED_DIR)) return { nodes: [], edges: [] };

  const files = readdirSync(LINKED_DIR).filter((f) => f.endsWith(".md"));

  for (const file of files) {
    const slug = file.replace(".md", "");
    const type = slug.split("-")[0];
    const content = readFileSync(join(LINKED_DIR, file), "utf-8");

    let title = slug;
    try {
      const parsed = matter(content);
      title = (parsed.data.title as string) || slug;
    } catch {}

    nodes.set(slug, { slug, type, title });

    // Extract [[wikilinks]] — only valid slugs (pr-*, issue-*, commit-*, contributor-*, doc-*)
    const linkRegex = /\[\[([^\]|]+?)(?:\|[^\]]+)?\]\]/g;
    let match: RegExpExecArray | null;
    while ((match = linkRegex.exec(content)) !== null) {
      const target = match[1].trim();
      if (!target.match(/^(pr|issue|commit|contributor|doc)-/)) continue;
      const key = `${slug}→${target}`;
      if (!seen.has(key) && target !== slug) {
        edges.push({ from: slug, to: target, type: "references" });
        seen.add(key);
        if (!nodes.has(target)) {
          nodes.set(target, { slug: target, type: target.split("-")[0] });
        }
      }
    }
  }

  cachedGraph = { nodes: Array.from(nodes.values()), edges };
  cacheTime = Date.now();
  return cachedGraph;
}

graphRoutes.get("/edges", (c) => {
  const graph = buildGraphFromFiles();
  return c.json(graph);
});

graphRoutes.get("/stats", (c) => {
  const graph = buildGraphFromFiles();
  const typeCount: Record<string, number> = {};
  for (const n of graph.nodes) {
    typeCount[n.type] = (typeCount[n.type] || 0) + 1;
  }
  return c.json({
    Pages: graph.nodes.length,
    Links: graph.edges.length,
    ...typeCount,
  });
});

graphRoutes.get("/backlinks/:slug", (c) => {
  const slug = c.req.param("slug");
  const graph = buildGraphFromFiles();
  const backlinks = graph.edges
    .filter((e) => e.to === slug)
    .map((e) => ({ from_slug: e.from, to_slug: e.to, link_type: e.type }));
  return c.json(backlinks);
});

graphRoutes.get("/node/:slug", (c) => {
  const slug = c.req.param("slug");
  const graph = buildGraphFromFiles();
  const node = graph.nodes.find((n) => n.slug === slug);
  const outgoing = graph.edges.filter((e) => e.from === slug);
  const incoming = graph.edges.filter((e) => e.to === slug);
  return c.json({ node, outgoing, incoming });
});
