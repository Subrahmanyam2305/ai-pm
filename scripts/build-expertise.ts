/**
 * Build expertise profiles for all contributors by scanning PR/commit/issue pages.
 * Extracts conventional commit scopes, title keywords, and PR volume per area.
 * Outputs enriched contributors.json with top active contributors.
 */
import { readFileSync, readdirSync, writeFileSync } from "fs";
import { join } from "path";
import matter from "gray-matter";

const LINKED_DIR = join(import.meta.dir, "..", "data", "gbrain-linked");
const CONTRIBUTORS_OUT = join(import.meta.dir, "..", "data", "contributors.json");

interface ContributorProfile {
  login: string;
  avatar?: string;
  commitCount: number;
  prCount: number;
  issueCount: number;
  expertise: string[];
  recentActivity: string[];
  areas: Record<string, number>;
}

const SCOPE_REGEX = /^(?:v[\d.]+\s+)?(?:feat|fix|chore|refactor|security|docs|test|rfc|perf|ci|build)\(?([^)]*)\)?[:/]/i;
const TYPE_REGEX = /^(?:v[\d.]+\s+)?(feat|fix|chore|refactor|security|docs|test|rfc|perf|ci|build)/i;

const KEYWORD_MAP: Record<string, string[]> = {
  sync: ["sync", "git", "pull", "push", "clone", "submodule"],
  security: ["security", "sanitize", "auth", "oauth", "token", "xss", "injection", "csrf"],
  entities: ["entities", "entity", "person", "people", "timeline"],
  embeddings: ["embed", "embedding", "vector", "zembed", "ollama", "openai"],
  search: ["search", "query", "rerank", "score", "hybrid"],
  cjk: ["cjk", "chinese", "japanese", "korean", "unicode", "utf"],
  supervisor: ["supervisor", "watchdog", "process", "daemon", "restart", "crash"],
  doctor: ["doctor", "health", "check", "diagnose", "heal"],
  mcp: ["mcp", "tool", "stdio", "protocol"],
  providers: ["provider", "minimax", "anthropic", "gemini", "google", "recipe"],
  database: ["postgres", "pglite", "migration", "schema", "sql", "database"],
  frontend: ["ui", "frontend", "component", "render", "css", "html"],
  api: ["api", "endpoint", "route", "http", "rest", "server"],
  config: ["config", "env", "settings", "key", "self-contained"],
  export: ["export", "import", "slug", "markdown", "frontmatter"],
};

function extractAuthorFromBody(content: string): string | null {
  const match = content.match(/\*\*Author\*\*:\s*([^\s|*]+)/);
  return match ? match[1].trim() : null;
}

function inferAreas(title: string): string[] {
  const areas: string[] = [];

  // Extract conventional commit scope
  const scopeMatch = title.match(SCOPE_REGEX);
  if (scopeMatch && scopeMatch[1]) {
    areas.push(scopeMatch[1].toLowerCase());
  }

  // Check if it's a security-prefixed commit
  if (/^security:/i.test(title)) {
    areas.push("security");
  }

  // Keyword matching
  const lower = title.toLowerCase();
  for (const [area, keywords] of Object.entries(KEYWORD_MAP)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      if (!areas.includes(area)) areas.push(area);
    }
  }

  return areas;
}

function main() {
  const profiles = new Map<string, ContributorProfile>();
  const prTitles = new Map<string, string[]>(); // login → recent PR titles

  const files = readdirSync(LINKED_DIR).filter((f) => f.endsWith(".md"));
  console.log(`[build-expertise] Scanning ${files.length} pages...`);

  for (const file of files) {
    const slug = file.replace(".md", "");
    const type = slug.split("-")[0];
    const raw = readFileSync(join(LINKED_DIR, file), "utf-8");

    let title = "";
    try {
      const parsed = matter(raw);
      title = (parsed.data.title as string) || "";
    } catch {
      const titleMatch = raw.match(/^#\s+(.+)$/m);
      title = titleMatch?.[1] || "";
    }

    const author = extractAuthorFromBody(raw);
    if (!author || author.length < 2) continue;

    // Skip bot-like co-author lines
    if (author.includes("@") || author.includes("noreply")) continue;

    if (!profiles.has(author)) {
      profiles.set(author, {
        login: author,
        commitCount: 0,
        prCount: 0,
        issueCount: 0,
        expertise: [],
        recentActivity: [],
        areas: {},
      });
      prTitles.set(author, []);
    }

    const profile = profiles.get(author)!;

    if (type === "pr") {
      profile.prCount++;
      prTitles.get(author)!.push(title);
      const areas = inferAreas(title);
      for (const area of areas) {
        profile.areas[area] = (profile.areas[area] || 0) + 1;
      }
    } else if (type === "commit") {
      profile.commitCount++;
      const areas = inferAreas(title);
      for (const area of areas) {
        profile.areas[area] = (profile.areas[area] || 0) + 1;
      }
    } else if (type === "issue") {
      profile.issueCount++;
    }
  }

  // Rank contributors by PR count
  const ranked = [...profiles.values()]
    .filter((p) => p.prCount >= 3)
    .sort((a, b) => b.prCount - a.prCount)
    .slice(0, 20);

  console.log(`[build-expertise] Found ${profiles.size} unique authors, keeping top ${ranked.length}`);

  // Derive expertise from areas
  for (const profile of ranked) {
    const sortedAreas = Object.entries(profile.areas)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    profile.expertise = sortedAreas.map(([area]) => area);
    profile.recentActivity = prTitles.get(profile.login)!.slice(-5);

    console.log(
      `  ${profile.login} (${profile.prCount} PRs): ${profile.expertise.join(", ") || "general"}`
    );
  }

  // Try to preserve avatars from existing contributors.json
  try {
    const existing = JSON.parse(readFileSync(CONTRIBUTORS_OUT, "utf-8"));
    const avatarMap = new Map<string, string>();
    for (const c of existing) {
      if (c.avatar) avatarMap.set(c.login, c.avatar);
    }
    for (const profile of ranked) {
      if (avatarMap.has(profile.login)) {
        profile.avatar = avatarMap.get(profile.login);
      }
    }
  } catch {}

  // Output
  const output = ranked.map((p) => ({
    login: p.login,
    avatar: p.avatar || undefined,
    commitCount: p.commitCount,
    prCount: p.prCount,
    expertise: p.expertise,
    recentActivity: p.recentActivity,
    areas: p.areas,
  }));

  writeFileSync(CONTRIBUTORS_OUT, JSON.stringify(output, null, 2));
  console.log(`\n[build-expertise] Written ${output.length} contributors to ${CONTRIBUTORS_OUT}`);
}

main();
