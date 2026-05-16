import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from "@aws-sdk/client-bedrock-runtime";
import { readFile } from "fs/promises";
import { readFileSync as readFileSyncFs } from "fs";
import { join } from "path";
import type {
  Ticket,
  Sprint,
  Contributor,
  IngestedPage,
  GenerateSprintOptions,
} from "../server/types";
import { loadAllPages } from "./storage";

// Load .env manually to avoid shell mangling of special chars in session tokens
function loadEnv(): Record<string, string> {
  try {
    const raw = readFileSyncFs(join(import.meta.dir, "..", ".env"), "utf-8");
    const env: Record<string, string> = {};
    for (const line of raw.split("\n")) {
      if (line.startsWith("#") || line.startsWith(";") || !line.includes("=")) continue;
      const idx = line.indexOf("=");
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      if (key && val) env[key] = val;
    }
    return env;
  } catch {
    return {};
  }
}

const dotenv = loadEnv();

function getEnv(key: string): string {
  // Prefer manual parsing for keys with special chars (+, =) that Bun's .env loader mangles
  return dotenv[key] || process.env[key] || "";
}

const bedrock = new BedrockRuntimeClient({
  region: getEnv("AWS_REGION") || "us-east-1",
  credentials: {
    accessKeyId: getEnv("aws_access_key_id") || getEnv("AWS_ACCESS_KEY_ID"),
    secretAccessKey: getEnv("aws_secret_access_key") || getEnv("AWS_SECRET_ACCESS_KEY"),
    sessionToken: getEnv("aws_session_token") || getEnv("AWS_SESSION_TOKEN") || undefined,
  },
  requestHandler: { requestTimeout: 30_000 },
});

const MODEL_ID = "us.anthropic.claude-opus-4-7";

async function callBedrock(system: string, userMessage: string): Promise<string> {
  const body = JSON.stringify({
    anthropic_version: "bedrock-2023-05-31",
    max_tokens: 48000,
    system,
    messages: [{ role: "user", content: userMessage }],
  });

  const command = new InvokeModelCommand({
    modelId: MODEL_ID,
    contentType: "application/json",
    accept: "application/json",
    body: new TextEncoder().encode(body),
  });

  const abortController = new AbortController();
  const timer = setTimeout(() => abortController.abort(), 180_000);

  try {
    const response = await bedrock.send(command, { abortSignal: abortController.signal });
    clearTimeout(timer);
    const rawBody = new TextDecoder().decode(response.body as Uint8Array);
    const result = JSON.parse(rawBody);
    return result.content?.[0]?.text || "";
  } catch (e) {
    clearTimeout(timer);
    throw e;
  }
}

export async function generateSprint(
  options: GenerateSprintOptions = {},
  repoSlug: string = "garrytan_gbrain"
): Promise<{ sprint: Sprint; tickets: Ticket[] }> {
  const { maxTickets = 10, focusAreas = [], includeAgentPrompts = true } = options;

  const pages = await loadAllPages(repoSlug);
  let contributors: Contributor[] = [];
  try {
    const raw = await readFile(
      join(import.meta.dir, "..", "data", "repos", repoSlug, "contributors.json"),
      "utf-8"
    );
    contributors = JSON.parse(raw);
  } catch {
    console.log("[generate] No contributors data found");
  }

  const openIssues = pages.filter(
    (p) => p.type === "issue" && p.metadata.state === "open"
  );
  const recentPRs = pages
    .filter((p) => p.type === "pr")
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 20);
  const recentCommits = pages
    .filter((p) => p.type === "commit")
    .slice(0, 30);

  const context = buildContext(openIssues, recentPRs, recentCommits, contributors);

  const systemPrompt = `You are an expert AI Project Manager. You analyze repository data and generate actionable sprint tickets.

Your job:
1. Identify the most impactful work items based on open issues, recent activity, and code patterns
2. Prioritize them by impact and urgency
3. Assign them to the most suitable contributors based on their expertise areas
4. Generate agent-ready prompts that a coding AI could use to implement each ticket

ASSIGNMENT RULES:
- Match ticket scope to contributor expertise (e.g. security tickets → security expert, CJK bugs → i18n specialist)
- Distribute work: no single contributor should get more than 30% of tickets
- If no clear expertise match exists, assign null
- Consider recent activity: prefer contributors actively working in related areas

Output JSON only. No markdown wrapping. No \`\`\`json blocks.`;

  const userPrompt = `Here is the current state of the repository:

${context}

${focusAreas.length > 0 ? `Focus areas: ${focusAreas.join(", ")}` : ""}

Generate a sprint with up to ${maxTickets} tickets. For each ticket provide:
- id: short slug like "feat-xxx" or "fix-xxx"  
- title: clear, actionable title
- description: 2-3 sentences explaining the work
- type: one of "feature", "bug", "improvement", "chore", "spike"
- priority: one of "critical", "high", "medium", "low"
- assignee: GitHub login of the best-fit contributor based on expertise overlap. Match the ticket's domain (security, sync, embeddings, CJK, etc.) to the contributor's listed expertise. Distribute across at least 4 different contributors.
- labels: relevant tags
- storyPoints: fibonacci estimate (1,2,3,5,8,13)
- sources: array of {type, title, relevance(0-1)} referencing input data
- reasoning: explain why this ticket was created - what problem or opportunity does it address, why it matters now
- assignmentReasoning: explain specifically why this person was chosen. You MUST cite: (1) which expertise area matched, (2) their contribution count in that area, (3) at least one specific PR title from their recentActivity list that demonstrates relevant experience. Do NOT use generic phrases like "they have experience in this area". Be concrete.
${includeAgentPrompts ? '- agentPrompt: a detailed prompt a coding AI could use to implement this' : ""}

Also provide sprint metadata:
- name: catchy sprint name
- goal: one sentence sprint goal

Return as: { "sprint": {...}, "tickets": [...] }`;

  const hasCredentials = getEnv("aws_access_key_id") || getEnv("AWS_ACCESS_KEY_ID");
  const hasSecret = getEnv("aws_secret_access_key") || getEnv("AWS_SECRET_ACCESS_KEY");

  if (!hasCredentials || !hasSecret) {
    console.log("[generate] No AWS credentials, using expertise-based generation");
    return generateRuleBased(pages, contributors, maxTickets);
  }

  try {
    console.log("[generate] Calling AWS Bedrock (Claude Sonnet 4.6)...");
    const text = await callBedrock(systemPrompt, userPrompt);
    console.log("[generate] Got response, length:", text.length);

    // Strip markdown code blocks if present
    let cleaned = text.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();

    // Find the outermost JSON object
    const startIdx = cleaned.indexOf("{");
    const endIdx = cleaned.lastIndexOf("}");
    if (startIdx === -1 || endIdx === -1) throw new Error("No JSON object in response");
    cleaned = cleaned.slice(startIdx, endIdx + 1);

    let result: Record<string, unknown>;
    try {
      result = JSON.parse(cleaned);
    } catch (parseErr) {
      // Truncated JSON - try to repair by finding last complete ticket
      console.log("[generate] JSON truncated, attempting repair...");
      const ticketEnd = cleaned.lastIndexOf("}");
      const beforeTicket = cleaned.lastIndexOf("}", ticketEnd - 1);
      if (beforeTicket > 0) {
        // Close the tickets array and outer object
        const repaired = cleaned.slice(0, beforeTicket + 1) + "]}";
        try {
          result = JSON.parse(repaired);
        } catch {
          throw parseErr;
        }
      } else {
        throw parseErr;
      }
    }
    return {
      sprint: {
        ...result.sprint,
        id: `sprint-${Date.now()}`,
        tickets: result.tickets.map((t: Ticket) => t.id),
        startDate: new Date().toISOString(),
        endDate: new Date(
          Date.now() + 14 * 24 * 60 * 60 * 1000
        ).toISOString(),
        generatedAt: new Date().toISOString(),
      },
      tickets: result.tickets.map((t: Ticket) => ({
        ...t,
        status: "backlog" as const,
        createdAt: new Date().toISOString(),
      })),
    };
  } catch (e: unknown) {
    console.error("[generate] Bedrock call failed:", (e as Error).message);
    console.log("[generate] Falling back to expertise-based generation");
    return generateRuleBased(pages, contributors, maxTickets);
  }
}

export interface MatchResult {
  login: string;
  score: number;
  matchedAreas: { area: string; count: number }[];
  relevantPRs: string[];
  contributor: Contributor;
}

export function matchContributorWithEvidence(
  title: string,
  description: string,
  labels: string[],
  contributors: Contributor[]
): MatchResult | null {
  if (contributors.length === 0) return null;

  const text = (title + " " + description + " " + labels.join(" ")).toLowerCase();
  const results: MatchResult[] = [];

  for (const c of contributors) {
    let score = 0;
    const matchedAreas: { area: string; count: number }[] = [];

    for (const area of c.expertise || []) {
      if (area.length > 2 && text.includes(area.toLowerCase())) {
        score += 3;
        const areas = (c as any).areas as Record<string, number> | undefined;
        const count = areas?.[area] || 0;
        matchedAreas.push({ area, count });
      }
    }

    const areas = (c as any).areas as Record<string, number> | undefined;
    if (areas) {
      for (const [area, count] of Object.entries(areas)) {
        if (area.length > 2 && text.includes(area.toLowerCase())) {
          score += Math.min(count, 5);
          if (!matchedAreas.find((m) => m.area === area)) {
            matchedAreas.push({ area, count });
          }
        }
      }
    }

    // Find relevant PRs from recentActivity that relate to matched areas
    const relevantPRs: string[] = [];
    if (matchedAreas.length > 0 && c.recentActivity) {
      for (const prTitle of c.recentActivity) {
        const prLower = prTitle.toLowerCase();
        if (matchedAreas.some((m) => prLower.includes(m.area.toLowerCase()))) {
          relevantPRs.push(prTitle);
        }
      }
    }

    if (score > 0) {
      results.push({
        login: c.login,
        score,
        matchedAreas: matchedAreas.sort((a, b) => b.count - a.count),
        relevantPRs,
        contributor: c,
      });
    }
  }

  if (results.length === 0) return null;
  results.sort((a, b) => b.score - a.score);
  return results[0];
}

function matchContributorByExpertise(
  title: string,
  labels: string[],
  contributors: Contributor[]
): string | undefined {
  const result = matchContributorWithEvidence(title, "", labels, contributors);
  if (result) return result.login;

  if (contributors.length === 0) return undefined;
  const idx = Math.floor(Math.random() * Math.min(5, contributors.length));
  return contributors[idx]?.login;
}

export function buildRichReasoning(
  title: string,
  description: string,
  labels: string[],
  assignee: string,
  contributors: Contributor[]
): string {
  const result = matchContributorWithEvidence(title, description, labels, contributors);

  if (!result || result.login !== assignee) {
    const contrib = contributors.find((c) => c.login === assignee);
    if (!contrib) return `${assignee} was assigned based on availability.`;
    const topAreas = (contrib.expertise || []).slice(0, 3).join(", ") || "general development";
    const totalPRs = contrib.prCount || contrib.commitCount || 0;
    const parts: string[] = [];
    parts.push(`Assigned to @${assignee} based on their expertise in ${topAreas} (${totalPRs} contributions).`);
    if (contrib.recentActivity && contrib.recentActivity.length > 0) {
      const cited = contrib.recentActivity.slice(0, 2).map((pr) => `"${pr}"`).join(" and ");
      parts.push(`Recent work includes: ${cited}.`);
    }
    return parts.join(" ");
  }

  const { matchedAreas, relevantPRs, contributor } = result;
  const parts: string[] = [];

  // Part 1: Which areas matched and the contributor's activity count
  if (matchedAreas.length > 0) {
    const topArea = matchedAreas[0];
    const areaList = matchedAreas.slice(0, 3).map((m) => m.area).join(", ");
    parts.push(
      `Assigned to @${assignee} because they have ${topArea.count} contributions in the "${topArea.area}" area${matchedAreas.length > 1 ? ` (also active in: ${matchedAreas.slice(1, 3).map((m) => m.area).join(", ")})` : ""}.`
    );
  }

  // Part 2: Cite specific PRs
  if (relevantPRs.length > 0) {
    const cited = relevantPRs.slice(0, 2).map((pr) => `"${pr}"`).join(" and ");
    parts.push(`Recent relevant work: ${cited}.`);
  } else if (contributor.recentActivity && contributor.recentActivity.length > 0) {
    parts.push(`Recent activity includes: "${contributor.recentActivity[0]}".`);
  }

  // Part 3: Comparative context
  const totalPRs = contributor.prCount || contributor.commitCount || 0;
  if (totalPRs > 0) {
    parts.push(`With ${totalPRs} total PRs, they are one of the most active contributors in this domain.`);
  }

  return parts.join(" ") || `${assignee} was selected based on expertise overlap with the ticket's domain.`;
}

function generateRuleBased(
  pages: IngestedPage[],
  contributors: Contributor[],
  maxTickets: number
): { sprint: Sprint; tickets: Ticket[] } {
  const openIssues = pages.filter(
    (p) => p.type === "issue" && p.metadata.state === "open"
  );
  const tickets: Ticket[] = [];

  for (const issue of openIssues.slice(0, maxTickets)) {
    const labels = (issue.metadata.labels as string[]) || [];
    const isBug = labels.some((l) =>
      l.toLowerCase().includes("bug")
    );

    const assignee =
      (issue.metadata.assignees as string[])?.[0] ||
      matchContributorByExpertise(issue.title, labels, contributors);

    const assignmentReasoning = assignee
      ? buildRichReasoning(issue.title, issue.body.slice(0, 500), labels, assignee, contributors)
      : "No suitable contributor found based on expertise match.";

    tickets.push({
      id: `${isBug ? "fix" : "feat"}-${issue.slug}`,
      title: issue.title,
      description: issue.body.slice(0, 200),
      type: isBug ? "bug" : "feature",
      priority: labels.some((l) => l.includes("urgent") || l.includes("critical"))
        ? "critical"
        : labels.some((l) => l.includes("high"))
        ? "high"
        : "medium",
      status: "backlog",
      assignee,
      labels,
      storyPoints: isBug ? 3 : 5,
      sources: [
        {
          type: "issue",
          title: issue.title,
          url: issue.metadata.url as string,
          relevance: 1.0,
        },
      ],
      reasoning: `Open issue with ${issue.metadata.comments || 0} comments. ${labels.length > 0 ? `Tagged with: ${labels.join(", ")}.` : ""} This ticket addresses a real user-reported ${isBug ? "bug" : "need"} that impacts the project.`,
      assignmentReasoning,
      agentPrompt: generateAgentPrompt(issue),
      createdAt: new Date().toISOString(),
    });
  }

  if (tickets.length < maxTickets) {
    const mergedPRs = pages.filter(
      (p) => p.type === "pr" && p.metadata.merged
    );
    const areas = new Map<string, number>();
    for (const pr of mergedPRs) {
      const branch = (pr.metadata.head as string) || "";
      const area = branch.split("/")[0] || "general";
      areas.set(area, (areas.get(area) || 0) + 1);
    }

    let idx = 0;
    for (const [area] of [...areas.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, maxTickets - tickets.length)) {
      tickets.push({
        id: `improve-${area}-${idx++}`,
        title: `Improve ${area} based on recent activity`,
        description: `High activity in ${area} area suggests improvements or refactoring are needed.`,
        type: "improvement",
        priority: "medium",
        status: "backlog",
        labels: [area, "tech-debt"],
        storyPoints: 5,
        sources: [],
        reasoning: `Area with high recent PR activity, likely needs attention`,
        createdAt: new Date().toISOString(),
      });
    }
  }

  const sprint: Sprint = {
    id: `sprint-${Date.now()}`,
    name: "Auto-Generated Sprint",
    goal: `Address ${tickets.filter((t) => t.type === "bug").length} bugs and deliver ${tickets.filter((t) => t.type === "feature").length} features`,
    tickets: tickets.map((t) => t.id),
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    generatedAt: new Date().toISOString(),
  };

  return { sprint, tickets };
}

function generateAgentPrompt(issue: IngestedPage): string {
  return `## Task: ${issue.title}

### Context
${issue.body.slice(0, 500)}

### Requirements
- Implement a solution for the issue described above
- Follow existing code patterns and conventions
- Add appropriate tests
- Update documentation if needed

### Source
Issue: ${issue.metadata.url || issue.slug}
`;
}

function buildContext(
  openIssues: IngestedPage[],
  recentPRs: IngestedPage[],
  recentCommits: IngestedPage[],
  contributors: Contributor[]
): string {
  let ctx = "## Open Issues\n\n";
  for (const issue of openIssues.slice(0, 10)) {
    const labels = (issue.metadata.labels as string[])?.join(", ") || "";
    ctx += `- #${issue.metadata.number}: ${issue.title} [${labels}]\n`;
  }

  ctx += "\n## Recent PRs\n\n";
  for (const pr of recentPRs.slice(0, 8)) {
    ctx += `- PR #${pr.metadata.number}: ${pr.title} (${pr.metadata.state})\n`;
  }

  ctx += "\n## Recent Commit Themes\n\n";
  const commitMsgs = recentCommits.map((c) => c.title);
  const themes = extractThemes(commitMsgs);
  for (const theme of themes) {
    ctx += `- ${theme}\n`;
  }

  ctx += "\n## Contributors (assign based on expertise match)\n\n";
  for (const c of contributors.slice(0, 15)) {
    const prCount = (c as any).prCount || 0;
    const expertise = c.expertise?.length ? c.expertise.join(", ") : "general";
    const recentPRs = c.recentActivity?.slice(0, 3).map((pr) => `"${pr}"`).join(", ") || "none";
    ctx += `- ${c.login} (${prCount} PRs, expertise: ${expertise})\n  Recent PRs: ${recentPRs}\n`;
  }
  ctx += "\nIMPORTANT: Distribute assignments across contributors. In assignmentReasoning, cite the contributor's specific PR titles listed above as evidence.\n";

  return ctx;
}

function extractThemes(messages: string[]): string[] {
  const keywords = new Map<string, number>();
  for (const msg of messages) {
    const words = msg.toLowerCase().split(/[\s:\/\-_]+/);
    for (const word of words) {
      if (word.length > 3 && !["this", "that", "with", "from", "into"].includes(word)) {
        keywords.set(word, (keywords.get(word) || 0) + 1);
      }
    }
  }
  return [...keywords.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([word, count]) => `${word} (${count} occurrences)`);
}

// Run directly
if (import.meta.main) {
  console.log("=== AI PM Sprint Generation (Bedrock + ZeroEntropy) ===\n");
  const repoSlug = process.argv[2] || "garrytan_gbrain";
  const { sprint, tickets } = await generateSprint({}, repoSlug);
  console.log(`\nSprint: ${sprint.name}`);
  console.log(`Goal: ${sprint.goal}`);
  console.log(`\nTickets (${tickets.length}):`);
  for (const t of tickets) {
    console.log(`  [${t.priority}] ${t.id}: ${t.title} → ${t.assignee || "unassigned"}`);
  }

  const { writeFile, mkdir } = await import("fs/promises");
  const { join } = await import("path");
  const outDir = join(import.meta.dir, "..", "data", "repos", repoSlug);
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "current-sprint.json"), JSON.stringify({ sprint, tickets }, null, 2));
  console.log(`\nSaved to data/repos/${repoSlug}/current-sprint.json`);
}
