import { Octokit } from "octokit";
import type { IngestedPage, Contributor } from "../server/types";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const TARGET_REPO = process.env.TARGET_REPO || "garrytan/gbrain";

const [owner, repo] = TARGET_REPO.split("/");

const octokit = new Octokit({ auth: GITHUB_TOKEN || undefined });

export async function ingestIssues(): Promise<IngestedPage[]> {
  console.log(`[ingest] Fetching issues from ${owner}/${repo}...`);
  const pages: IngestedPage[] = [];

  try {
    const issues = await octokit.paginate(octokit.rest.issues.listForRepo, {
      owner,
      repo,
      state: "all",
      per_page: 100,
    });

    for (const issue of issues) {
      if (issue.pull_request) continue;

      pages.push({
        slug: `issue-${issue.number}`,
        type: "issue",
        title: issue.title,
        body: formatIssueBody(issue),
        metadata: {
          number: issue.number,
          state: issue.state,
          labels: issue.labels.map((l) =>
            typeof l === "string" ? l : l.name
          ),
          author: issue.user?.login,
          assignees: issue.assignees?.map((a) => a.login) || [],
          comments: issue.comments,
          created_at: issue.created_at,
          closed_at: issue.closed_at,
          url: issue.html_url,
        },
        createdAt: issue.created_at,
      });
    }
  } catch (e: unknown) {
    console.warn(`[ingest] Issues fetch failed (may need GITHUB_TOKEN):`, (e as Error).message);
  }

  console.log(`[ingest] Got ${pages.length} issues`);
  return pages;
}

export async function ingestPRs(): Promise<IngestedPage[]> {
  console.log(`[ingest] Fetching PRs from ${owner}/${repo}...`);
  const pages: IngestedPage[] = [];

  try {
    const prs = await octokit.paginate(octokit.rest.pulls.list, {
      owner,
      repo,
      state: "all",
      per_page: 100,
    });

    for (const pr of prs) {
      pages.push({
        slug: `pr-${pr.number}`,
        type: "pr",
        title: pr.title,
        body: formatPRBody(pr),
        metadata: {
          number: pr.number,
          state: pr.state,
          merged: pr.merged_at !== null,
          author: pr.user?.login,
          reviewers: pr.requested_reviewers?.map((r: { login: string }) => r.login) || [],
          additions: pr.additions,
          deletions: pr.deletions,
          changed_files: pr.changed_files,
          created_at: pr.created_at,
          merged_at: pr.merged_at,
          url: pr.html_url,
          base: pr.base?.ref,
          head: pr.head?.ref,
        },
        createdAt: pr.created_at,
      });
    }
  } catch (e: unknown) {
    console.warn(`[ingest] PRs fetch failed:`, (e as Error).message);
  }

  console.log(`[ingest] Got ${pages.length} PRs`);
  return pages;
}

export async function ingestCommits(): Promise<IngestedPage[]> {
  console.log(`[ingest] Fetching commits from ${owner}/${repo}...`);
  const pages: IngestedPage[] = [];

  try {
    const commits = await octokit.paginate(octokit.rest.repos.listCommits, {
      owner,
      repo,
      per_page: 100,
    });

    for (const commit of commits.slice(0, 200)) {
      const sha = commit.sha.slice(0, 7);
      pages.push({
        slug: `commit-${sha}`,
        type: "commit",
        title: commit.commit.message.split("\n")[0],
        body: formatCommitBody(commit),
        metadata: {
          sha: commit.sha,
          short_sha: sha,
          author: commit.author?.login || commit.commit.author?.name,
          date: commit.commit.author?.date,
          message: commit.commit.message,
          url: commit.html_url,
        },
        createdAt: commit.commit.author?.date || new Date().toISOString(),
      });
    }
  } catch (e: unknown) {
    console.warn(`[ingest] Commits fetch failed:`, (e as Error).message);
  }

  console.log(`[ingest] Got ${pages.length} commits`);
  return pages;
}

export async function ingestContributors(): Promise<{
  pages: IngestedPage[];
  contributors: Contributor[];
}> {
  console.log(`[ingest] Fetching contributors from ${owner}/${repo}...`);
  const pages: IngestedPage[] = [];
  const contributors: Contributor[] = [];

  try {
    const contribs = await octokit.rest.repos.listContributors({
      owner,
      repo,
      per_page: 50,
    });

    for (const c of contribs.data) {
      if (!c.login) continue;

      const contributor: Contributor = {
        login: c.login,
        avatar: c.avatar_url,
        expertise: [],
        recentActivity: [],
        commitCount: c.contributions || 0,
      };
      contributors.push(contributor);

      pages.push({
        slug: `contributor-${c.login}`,
        type: "contributor",
        title: c.login,
        body: `# ${c.login}\n\nContributor with ${c.contributions} commits.\n\n![avatar](${c.avatar_url})`,
        metadata: {
          login: c.login,
          contributions: c.contributions,
          avatar: c.avatar_url,
          url: `https://github.com/${c.login}`,
        },
        createdAt: new Date().toISOString(),
      });
    }
  } catch (e: unknown) {
    console.warn(`[ingest] Contributors fetch failed:`, (e as Error).message);
  }

  console.log(`[ingest] Got ${contributors.length} contributors`);
  return { pages, contributors };
}

export async function ingestReadme(): Promise<IngestedPage[]> {
  console.log(`[ingest] Fetching README from ${owner}/${repo}...`);
  const pages: IngestedPage[] = [];

  try {
    const { data } = await octokit.rest.repos.getReadme({ owner, repo });
    const content = Buffer.from(data.content, "base64").toString("utf-8");

    pages.push({
      slug: "doc-readme",
      type: "doc",
      title: `${owner}/${repo} README`,
      body: content,
      metadata: {
        path: data.path,
        url: data.html_url,
      },
      createdAt: new Date().toISOString(),
    });
  } catch (e: unknown) {
    console.warn(`[ingest] README fetch failed:`, (e as Error).message);
  }

  return pages;
}

function formatIssueBody(issue: Record<string, unknown>): string {
  const labels = (issue.labels as Array<{ name?: string } | string>)
    .map((l) => (typeof l === "string" ? l : l.name))
    .join(", ");

  let body = `# ${issue.title}\n\n`;
  body += `**State**: ${issue.state} | **Labels**: ${labels || "none"}\n`;
  body += `**Author**: ${(issue.user as { login: string })?.login} | **Comments**: ${issue.comments}\n\n`;
  if (issue.body) body += `${issue.body}\n`;
  return body;
}

function formatPRBody(pr: Record<string, unknown>): string {
  let body = `# PR #${pr.number}: ${pr.title}\n\n`;
  body += `**State**: ${pr.state}${(pr as { merged_at?: string }).merged_at ? " (merged)" : ""}\n`;
  body += `**Author**: ${(pr.user as { login: string })?.login}\n`;
  body += `**Changes**: +${pr.additions}/-${pr.deletions} across ${pr.changed_files} files\n`;
  body += `**Branch**: ${(pr.head as { ref: string })?.ref} → ${(pr.base as { ref: string })?.ref}\n\n`;
  if (pr.body) body += `${pr.body}\n`;
  return body;
}

function formatCommitBody(commit: Record<string, unknown>): string {
  const c = commit.commit as { message: string; author?: { name?: string; date?: string } };
  let body = `# ${c.message.split("\n")[0]}\n\n`;
  body += `**Author**: ${c.author?.name}\n`;
  body += `**Date**: ${c.author?.date}\n`;
  body += `**SHA**: ${(commit as { sha: string }).sha}\n\n`;
  if (c.message.includes("\n")) {
    body += c.message.split("\n").slice(1).join("\n");
  }
  return body;
}
