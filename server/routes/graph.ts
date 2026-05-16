import { Hono } from "hono";
import { readFileSync, readdirSync, existsSync } from "fs";
import { join } from "path";
import matter from "gray-matter";

export const graphRoutes = new Hono();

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

const graphCache = new Map<string, { graph: { nodes: GraphNode[]; edges: GraphEdge[] }; time: number }>();

function buildGraphFromFiles(repoSlug: string): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const cached = graphCache.get(repoSlug);
  if (cached && Date.now() - cached.time < 60_000) return cached.graph;

  const linkedDir = join(import.meta.dir, "..", "..", "data", "repos", repoSlug, "gbrain-linked");
  if (!existsSync(linkedDir)) return { nodes: [], edges: [] };

  const nodes = new Map<string, GraphNode>();
  const edges: GraphEdge[] = [];
  const seen = new Set<string>();

  const files = readdirSync(linkedDir).filter((f) => f.endsWith(".md"));

  for (const file of files) {
    const slug = file.replace(".md", "");
    const type = slug.split("-")[0];
    const content = readFileSync(join(linkedDir, file), "utf-8");

    let title = slug;
    try {
      const parsed = matter(content);
      title = (parsed.data.title as string) || slug;
    } catch {}

    nodes.set(slug, { slug, type, title });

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

  const graph = { nodes: Array.from(nodes.values()), edges };
  graphCache.set(repoSlug, { graph, time: Date.now() });
  return graph;
}

graphRoutes.get("/edges", (c) => {
  const repoSlug = c.req.query("repo") || "garrytan_gbrain";
  const graph = buildGraphFromFiles(repoSlug);
  return c.json(graph);
});

graphRoutes.get("/stats", (c) => {
  const repoSlug = c.req.query("repo") || "garrytan_gbrain";
  const graph = buildGraphFromFiles(repoSlug);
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
  const repoSlug = c.req.query("repo") || "garrytan_gbrain";
  const slug = c.req.param("slug");
  const graph = buildGraphFromFiles(repoSlug);
  const backlinks = graph.edges
    .filter((e) => e.to === slug)
    .map((e) => ({ from_slug: e.from, to_slug: e.to, link_type: e.type }));
  return c.json(backlinks);
});

graphRoutes.get("/node/:slug", (c) => {
  const repoSlug = c.req.query("repo") || "garrytan_gbrain";
  const slug = c.req.param("slug");
  const graph = buildGraphFromFiles(repoSlug);
  const node = graph.nodes.find((n) => n.slug === slug);
  const outgoing = graph.edges.filter((e) => e.from === slug);
  const incoming = graph.edges.filter((e) => e.to === slug);

  let title = node?.title || slug;
  let body = "";
  let metadata: Record<string, unknown> = {};
  const linkedDir = join(import.meta.dir, "..", "..", "data", "repos", repoSlug, "gbrain-linked");
  const filePath = join(linkedDir, `${slug}.md`);
  if (existsSync(filePath)) {
    try {
      const raw = readFileSync(filePath, "utf-8");
      const parsed = matter(raw);
      title = (parsed.data.title as string) || title;
      metadata = { ...parsed.data };
      body = parsed.content.replace(/\n---\n\n## Related\n\n[\s\S]*$/, "").trim();

      // Extract inline metadata from body text
      const stateMatch = body.match(/\*\*State\*\*:\s*(\w+)/);
      if (stateMatch) metadata.state = stateMatch[1];
      const authorMatch = body.match(/\*\*Author\*\*:\s*([^\s|*]+)/);
      if (authorMatch) metadata.author = authorMatch[1];
      const labelsMatch = body.match(/\*\*Labels\*\*:\s*(.+)/);
      if (labelsMatch && labelsMatch[1].trim() !== "none") {
        metadata.labels = labelsMatch[1].split(",").map((l: string) => l.trim()).filter(Boolean);
      }
      // Construct GitHub URL from slug + repoSlug
      if (!metadata.url) {
        const match = slug.match(/^(issue|pr)-(\d+)$/);
        if (match) {
          const [, type, num] = match;
          const repoName = repoSlug.replace("_", "/");
          metadata.url = `https://github.com/${repoName}/${type === "pr" ? "pull" : "issues"}/${num}`;
        }
      }
    } catch {}
  }

  return c.json({ node, title, body, metadata, outgoing, incoming });
});
