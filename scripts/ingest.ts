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

async function main() {
  console.log("=== AI PM Ingestion Pipeline ===\n");

  const allPages: IngestedPage[] = [];
  let contributors: Contributor[] = [];

  // Ingest from GitHub
  const issues = await ingestIssues();
  allPages.push(...issues);

  const prs = await ingestPRs();
  allPages.push(...prs);

  const commits = await ingestCommits();
  allPages.push(...commits);

  const { pages: contribPages, contributors: contribs } =
    await ingestContributors();
  allPages.push(...contribPages);
  contributors = contribs;

  const readmePages = await ingestReadme();
  allPages.push(...readmePages);

  console.log(`\n[ingest] Total pages: ${allPages.length}`);
  console.log(
    `  Issues: ${issues.length}, PRs: ${prs.length}, Commits: ${commits.length}`
  );
  console.log(
    `  Contributors: ${contribs.length}, Docs: ${readmePages.length}`
  );

  // Save as markdown
  await savePages(allPages);

  // Export for GBrain
  await exportForGBrain(allPages);

  // Save contributors JSON
  const dataDir = join(import.meta.dir, "..", "data");
  await mkdir(dataDir, { recursive: true });
  await writeFile(
    join(dataDir, "contributors.json"),
    JSON.stringify(contributors, null, 2)
  );

  // Save summary
  const summary = {
    ingestedAt: new Date().toISOString(),
    repo: process.env.TARGET_REPO || "garrytan/gbrain",
    counts: {
      issues: issues.length,
      prs: prs.length,
      commits: commits.length,
      contributors: contribs.length,
      docs: readmePages.length,
      total: allPages.length,
    },
  };
  await writeFile(join(dataDir, "ingest-summary.json"), JSON.stringify(summary, null, 2));

  console.log("\n=== Ingestion Complete ===");
  console.log(`Pages saved to data/pages/`);
  console.log(`GBrain export at data/gbrain-export/`);
  console.log(`\nTo import into GBrain:`);
  console.log(`  cd data/gbrain-export && for f in *.md; do gbrain put "\${f%.md}" < "$f"; done`);
}

main().catch(console.error);
