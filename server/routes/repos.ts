import { Hono } from "hono";
import { readFile, writeFile, mkdir, rm } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import { runIngestion } from "../../scripts/ingest";
import { injectLinks } from "../../scripts/inject-links";
import { buildExpertise } from "../../scripts/build-expertise";

export const reposRoutes = new Hono();

const DATA_DIR = join(import.meta.dir, "..", "..", "data");
const REPOS_FILE = join(DATA_DIR, "repos.json");

interface RepoEntry {
  slug: string;
  repo: string;
  status: "ready" | "ingesting" | "error";
  ingestedAt?: string;
  error?: string;
  counts?: { issues: number; prs: number; commits: number; contributors: number };
}

async function loadRepos(): Promise<RepoEntry[]> {
  try {
    const raw = await readFile(REPOS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveRepos(repos: RepoEntry[]): Promise<void> {
  await writeFile(REPOS_FILE, JSON.stringify(repos, null, 2));
}

// GET /api/repos - list all repos
reposRoutes.get("/", async (c) => {
  const repos = await loadRepos();
  return c.json(repos);
});

// GET /api/repos/:slug/status - status of a specific repo
reposRoutes.get("/:slug/status", async (c) => {
  const slug = c.req.param("slug");
  const repos = await loadRepos();
  const repo = repos.find((r) => r.slug === slug);
  if (!repo) return c.json({ error: "Repo not found" }, 404);
  return c.json(repo);
});

// DELETE /api/repos/:slug - delete a repo and its data
reposRoutes.delete("/:slug", async (c) => {
  const slug = c.req.param("slug");
  const repos = await loadRepos();
  const idx = repos.findIndex((r) => r.slug === slug);
  if (idx === -1) return c.json({ error: "Repo not found" }, 404);

  repos.splice(idx, 1);
  await saveRepos(repos);

  const repoDir = join(DATA_DIR, "repos", slug);
  if (existsSync(repoDir)) {
    await rm(repoDir, { recursive: true, force: true });
  }

  return c.json({ ok: true, slug });
});

// POST /api/repos/ingest - start ingestion for a repo
reposRoutes.post("/ingest", async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const repoName = body.repo as string;
  if (!repoName || !repoName.includes("/")) {
    return c.json({ error: "Invalid repo format. Expected 'owner/repo'" }, 400);
  }

  const [owner, repo] = repoName.split("/");
  const slug = `${owner}_${repo}`;

  const repos = await loadRepos();
  const existing = repos.find((r) => r.slug === slug);

  if (existing?.status === "ingesting") {
    return c.json({ status: "ingesting", slug, message: "Already ingesting" });
  }

  // Mark as ingesting
  if (existing) {
    existing.status = "ingesting";
    existing.error = undefined;
  } else {
    repos.push({ slug, repo: repoName, status: "ingesting" });
  }
  await saveRepos(repos);

  // Run ingestion in background (don't await)
  runIngestionPipeline(slug, repoName).catch((e) => {
    console.error(`[repos] Ingestion failed for ${repoName}:`, e.message);
  });

  return c.json({ status: "ingesting", slug });
});

// GET /api/repos/:slug/board - board for specific repo
reposRoutes.get("/:slug/board", async (c) => {
  const slug = c.req.param("slug");
  const repoDir = join(DATA_DIR, "repos", slug);

  let sprint = null;
  let tickets: unknown[] = [];
  let contributors: unknown[] = [];

  try {
    const raw = await readFile(join(repoDir, "current-sprint.json"), "utf-8");
    const data = JSON.parse(raw);
    sprint = data.sprint;
    tickets = data.tickets;
  } catch {}

  try {
    const raw = await readFile(join(repoDir, "contributors.json"), "utf-8");
    contributors = JSON.parse(raw);
  } catch {}

  return c.json({
    sprints: sprint ? [sprint] : [],
    tickets,
    contributors,
    timeline: [],
  });
});

// GET /api/repos/:slug/graph/edges - graph for specific repo
reposRoutes.get("/:slug/graph/edges", async (c) => {
  const slug = c.req.param("slug");
  const graph = buildGraphForRepo(slug);
  return c.json(graph);
});

// GET /api/repos/:slug/graph/stats
reposRoutes.get("/:slug/graph/stats", async (c) => {
  const slug = c.req.param("slug");
  const graph = buildGraphForRepo(slug);
  const typeCount: Record<string, number> = {};
  for (const n of graph.nodes) {
    typeCount[n.type] = (typeCount[n.type] || 0) + 1;
  }
  return c.json({ Pages: graph.nodes.length, Links: graph.edges.length, ...typeCount });
});

// GET /api/repos/:slug/graph/backlinks/:nodeSlug
reposRoutes.get("/:slug/graph/backlinks/:nodeSlug", async (c) => {
  const slug = c.req.param("slug");
  const nodeSlug = c.req.param("nodeSlug");
  const graph = buildGraphForRepo(slug);
  const backlinks = graph.edges
    .filter((e) => e.to === nodeSlug)
    .map((e) => ({ from_slug: e.from, to_slug: e.to, link_type: e.type }));
  return c.json(backlinks);
});

// POST /api/repos/:slug/generate/sprint
reposRoutes.post("/:slug/generate/sprint", async (c) => {
  const slug = c.req.param("slug");
  const body = await c.req.json().catch(() => ({}));
  const { maxTickets, focusAreas, includeAgentPrompts } = body;

  const { generateSprint } = await import("../../scripts/generate-sprint");
  const result = await generateSprint(
    { maxTickets, focusAreas, includeAgentPrompts: includeAgentPrompts !== false },
    slug
  );

  const repoDir = join(DATA_DIR, "repos", slug);
  await mkdir(repoDir, { recursive: true });
  await writeFile(join(repoDir, "current-sprint.json"), JSON.stringify(result, null, 2));

  return c.json(result);
});

// POST /api/repos/:slug/issues/route - auto-route a new issue to the best contributor
reposRoutes.post("/:slug/issues/route", async (c) => {
  const slug = c.req.param("slug");
  const body = await c.req.json().catch(() => ({}));
  const { title, description, priority } = body as { title?: string; description?: string; priority?: string };

  if (!title) {
    return c.json({ error: "Title is required" }, 400);
  }

  const repoDir = join(DATA_DIR, "repos", slug);
  let contributors: any[] = [];
  try {
    const raw = await readFile(join(repoDir, "contributors.json"), "utf-8");
    contributors = JSON.parse(raw);
  } catch {}

  if (contributors.length === 0) {
    return c.json({ error: "No contributors data available for this repo" }, 400);
  }

  const { matchContributorWithEvidence, buildRichReasoning } = await import("../../scripts/generate-sprint");

  const result = matchContributorWithEvidence(title, description || "", [], contributors);
  const assignee = result?.login || contributors[0]?.login;
  const assignmentReasoning = buildRichReasoning(title, description || "", [], assignee, contributors);

  const ticket = {
    id: `issue-${Date.now().toString(36)}`,
    title,
    description: description || "",
    type: "feature" as const,
    priority: (priority as any) || "medium",
    status: "backlog" as const,
    assignee,
    labels: [],
    storyPoints: 5,
    sources: [],
    reasoning: `Manually created issue. ${description ? "User provided a description indicating this work is needed." : ""}`,
    assignmentReasoning,
    createdAt: new Date().toISOString(),
  };

  // Append to current-sprint.json
  let sprintData: { sprint: any; tickets: any[] } = { sprint: null, tickets: [] };
  try {
    const raw = await readFile(join(repoDir, "current-sprint.json"), "utf-8");
    sprintData = JSON.parse(raw);
  } catch {}

  sprintData.tickets.push(ticket);
  await mkdir(repoDir, { recursive: true });
  await writeFile(join(repoDir, "current-sprint.json"), JSON.stringify(sprintData, null, 2));

  return c.json({ ticket, matchDetails: result ? { score: result.score, matchedAreas: result.matchedAreas, relevantPRs: result.relevantPRs } : null });
});

// Background ingestion pipeline
async function runIngestionPipeline(slug: string, repoName: string) {
  const repos = await loadRepos();
  const entry = repos.find((r) => r.slug === slug)!;

  try {
    console.log(`[repos] Starting ingestion for ${repoName}...`);
    const { summary } = await runIngestion(repoName);

    console.log(`[repos] Running link injection for ${slug}...`);
    await injectLinks(slug);

    console.log(`[repos] Building expertise for ${slug}...`);
    buildExpertise(slug);

    entry.status = "ready";
    entry.ingestedAt = new Date().toISOString();
    entry.counts = summary.counts;
    entry.error = undefined;
    await saveRepos(repos);
    console.log(`[repos] Ingestion complete for ${repoName}`);
  } catch (e: unknown) {
    entry.status = "error";
    entry.error = (e as Error).message;
    await saveRepos(repos);
    console.error(`[repos] Ingestion failed for ${repoName}:`, (e as Error).message);
  }
}

// Graph building per repo (with caching)
import { readFileSync, readdirSync } from "fs";
import matter from "gray-matter";

interface GraphNode { slug: string; type: string; title?: string; }
interface GraphEdge { from: string; to: string; type: string; }

const graphCache = new Map<string, { graph: { nodes: GraphNode[]; edges: GraphEdge[] }; time: number }>();

function buildGraphForRepo(slug: string): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const cached = graphCache.get(slug);
  if (cached && Date.now() - cached.time < 60_000) return cached.graph;

  const linkedDir = join(DATA_DIR, "repos", slug, "gbrain-linked");
  if (!existsSync(linkedDir)) return { nodes: [], edges: [] };

  const nodes = new Map<string, GraphNode>();
  const edges: GraphEdge[] = [];
  const seen = new Set<string>();

  const files = readdirSync(linkedDir).filter((f) => f.endsWith(".md"));

  for (const file of files) {
    const nodeSlug = file.replace(".md", "");
    const type = nodeSlug.split("-")[0];
    const content = readFileSync(join(linkedDir, file), "utf-8");

    let title = nodeSlug;
    try {
      const parsed = matter(content);
      title = (parsed.data.title as string) || nodeSlug;
    } catch {}

    nodes.set(nodeSlug, { slug: nodeSlug, type, title });

    const linkRegex = /\[\[([^\]|]+?)(?:\|[^\]]+)?\]\]/g;
    let match: RegExpExecArray | null;
    while ((match = linkRegex.exec(content)) !== null) {
      const target = match[1].trim();
      if (!target.match(/^(pr|issue|commit|contributor|doc)-/)) continue;
      const key = `${nodeSlug}→${target}`;
      if (!seen.has(key) && target !== nodeSlug) {
        edges.push({ from: nodeSlug, to: target, type: "references" });
        seen.add(key);
        if (!nodes.has(target)) {
          nodes.set(target, { slug: target, type: target.split("-")[0] });
        }
      }
    }
  }

  const graph = { nodes: Array.from(nodes.values()), edges };
  graphCache.set(slug, { graph, time: Date.now() });
  return graph;
}
