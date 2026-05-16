import {
  ingestIssues,
  ingestPRs,
  ingestCommits,
  ingestContributors,
  ingestReadme,
} from "./github-ingestor";
import { savePages, exportForGBrain } from "./storage";
import type { IngestedPage, Contributor } from "../server/types";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

export async function runIngestion(targetRepo: string) {
  const [owner, repo] = targetRepo.split("/");
  if (!owner || !repo) throw new Error(`Invalid repo format: "${targetRepo}". Expected "owner/repo".`);

  const repoSlug = `${owner}_${repo}`;
  console.log(`=== AI PM Ingestion Pipeline: ${targetRepo} ===\n`);

  const allPages: IngestedPage[] = [];
  let contributors: Contributor[] = [];

  const issues = await ingestIssues(owner, repo);
  allPages.push(...issues);

  const prs = await ingestPRs(owner, repo);
  allPages.push(...prs);

  const commits = await ingestCommits(owner, repo);
  allPages.push(...commits);

  const { pages: contribPages, contributors: contribs } = await ingestContributors(owner, repo);
  allPages.push(...contribPages);
  contributors = contribs;

  const readmePages = await ingestReadme(owner, repo);
  allPages.push(...readmePages);

  console.log(`\n[ingest] Total pages: ${allPages.length}`);
  console.log(`  Issues: ${issues.length}, PRs: ${prs.length}, Commits: ${commits.length}`);
  console.log(`  Contributors: ${contribs.length}, Docs: ${readmePages.length}`);

  await savePages(allPages, repoSlug);
  await exportForGBrain(allPages, repoSlug);

  const repoDir = join(import.meta.dir, "..", "data", "repos", repoSlug);
  await mkdir(repoDir, { recursive: true });
  await writeFile(
    join(repoDir, "contributors.json"),
    JSON.stringify(contributors, null, 2)
  );

  const summary = {
    ingestedAt: new Date().toISOString(),
    repo: targetRepo,
    counts: {
      issues: issues.length,
      prs: prs.length,
      commits: commits.length,
      contributors: contribs.length,
      docs: readmePages.length,
      total: allPages.length,
    },
  };
  await writeFile(join(repoDir, "ingest-summary.json"), JSON.stringify(summary, null, 2));

  console.log("\n=== Ingestion Complete ===");
  console.log(`Pages saved to data/repos/${repoSlug}/pages/`);
  console.log(`GBrain export at data/repos/${repoSlug}/gbrain-export/`);

  return { repoSlug, summary };
}

// CLI entrypoint
if (import.meta.main) {
  const targetRepo = process.argv[2] || process.env.TARGET_REPO || "garrytan/gbrain";
  runIngestion(targetRepo).catch(console.error);
}
