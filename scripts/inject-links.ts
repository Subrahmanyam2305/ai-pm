/**
 * Link Injection Script
 * 
 * Processes all exported GBrain pages and injects [[wikilinks]].
 * Accepts a repo slug parameter to operate on per-repo directories.
 */

import { readdir, readFile, writeFile, mkdir } from "fs/promises";
import { join } from "path";
import matter from "gray-matter";

function getExportDir(repoSlug: string): string {
  return join(import.meta.dir, "..", "data", "repos", repoSlug, "gbrain-export");
}

function getLinkedDir(repoSlug: string): string {
  return join(import.meta.dir, "..", "data", "repos", repoSlug, "gbrain-linked");
}

interface PageMeta {
  slug: string;
  type: string;
  title: string;
  author?: string;
  number?: number;
  labels?: string[];
  state?: string;
  merged?: boolean;
  body: string;
}

async function loadAllExported(exportDir: string): Promise<PageMeta[]> {
  const files = await readdir(exportDir);
  const pages: PageMeta[] = [];

  for (const file of files) {
    if (!file.endsWith(".md")) continue;
    const raw = await readFile(join(exportDir, file), "utf-8");
    const { data, content } = matter(raw);
    pages.push({
      slug: file.replace(".md", ""),
      type: data.type || "unknown",
      title: data.title || "",
      author: data.author,
      number: data.number,
      labels: data.labels || data.tags || [],
      state: data.state,
      merged: data.merged,
      body: content,
    });
  }

  return pages;
}

function extractIssueRefs(text: string): number[] {
  const refs = new Set<number>();
  const patterns = [
    /(?:fix(?:es)?|close(?:s)?|resolve(?:s)?|related\s+to|references?|see)\s+#(\d+)/gi,
    /(?:^|\s)#(\d+)(?:\s|$|,|\.|\))/gm,
  ];
  for (const pat of patterns) {
    let match;
    while ((match = pat.exec(text)) !== null) {
      const num = parseInt(match[1]);
      if (num > 0 && num < 10000) refs.add(num);
    }
  }
  return [...refs];
}

function extractPRRefs(text: string): number[] {
  const refs = new Set<number>();
  const patterns = [
    /(?:PR|pull request)\s*#?(\d+)/gi,
    /\(#(\d+)\)/g,
  ];
  for (const pat of patterns) {
    let match;
    while ((match = pat.exec(text)) !== null) {
      const num = parseInt(match[1]);
      if (num > 0 && num < 10000) refs.add(num);
    }
  }
  return [...refs];
}

function extractMentions(text: string): string[] {
  const mentions = new Set<string>();
  const pat = /@([a-zA-Z0-9_-]+)/g;
  let match;
  while ((match = pat.exec(text)) !== null) {
    mentions.add(match[1]);
  }
  return [...mentions];
}

export async function injectLinks(repoSlug: string) {
  const exportDir = getExportDir(repoSlug);
  const linkedDir = getLinkedDir(repoSlug);

  console.log(`=== Link Injection: ${repoSlug} ===\n`);

  await mkdir(linkedDir, { recursive: true });
  const pages = await loadAllExported(exportDir);

  const issuesByNumber = new Map<number, string>();
  const prsByNumber = new Map<number, string>();
  const contributorSlugs = new Set<string>();

  for (const p of pages) {
    if (p.type === "issue") {
      const num = parseInt(p.slug.replace("issue-", ""));
      if (!isNaN(num)) issuesByNumber.set(num, p.slug);
    }
    if (p.type === "pr") {
      const num = parseInt(p.slug.replace("pr-", ""));
      if (!isNaN(num)) prsByNumber.set(num, p.slug);
    }
    if (p.type === "contributor") contributorSlugs.add(p.slug);
  }

  console.log(`Pages: ${pages.length}`);
  console.log(`Issues: ${issuesByNumber.size}, PRs: ${prsByNumber.size}, Contributors: ${contributorSlugs.size}\n`);

  let totalLinks = 0;

  for (const page of pages) {
    const links = new Set<string>();

    if (page.author) {
      const authorSlug = `contributor-${page.author}`;
      if (contributorSlugs.has(authorSlug)) links.add(authorSlug);
    }

    const issueRefs = extractIssueRefs(page.body);
    for (const num of issueRefs) {
      const slug = issuesByNumber.get(num);
      if (slug && slug !== page.slug) links.add(slug);
    }

    const prRefs = extractPRRefs(page.body);
    for (const num of prRefs) {
      const slug = prsByNumber.get(num);
      if (slug && slug !== page.slug) links.add(slug);
    }

    const mentions = extractMentions(page.body);
    for (const m of mentions) {
      const slug = `contributor-${m}`;
      if (contributorSlugs.has(slug)) links.add(slug);
    }

    if (page.type === "pr") {
      const titleRefs = extractIssueRefs(page.title);
      for (const num of titleRefs) {
        const slug = issuesByNumber.get(num);
        if (slug) links.add(slug);
      }
      const prTitlePR = extractPRRefs(page.title);
      for (const num of prTitlePR) {
        const slug = issuesByNumber.get(num) || prsByNumber.get(num);
        if (slug && slug !== page.slug) links.add(slug);
      }
    }

    if (page.type === "commit") {
      const commitPRRefs = extractPRRefs(page.title + "\n" + page.body);
      for (const num of commitPRRefs) {
        const slug = prsByNumber.get(num);
        if (slug) links.add(slug);
      }
      const commitIssueRefs = extractIssueRefs(page.title + "\n" + page.body);
      for (const num of commitIssueRefs) {
        const slug = issuesByNumber.get(num);
        if (slug) links.add(slug);
      }
    }

    let linkedBody = page.body;
    if (links.size > 0) {
      linkedBody += "\n\n---\n\n## Related\n\n";
      for (const slug of links) {
        linkedBody += `- [[${slug}]]\n`;
      }
      totalLinks += links.size;
    }

    const raw = await readFile(join(exportDir, `${page.slug}.md`), "utf-8");
    const { data } = matter(raw);

    const frontmatter: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data)) {
      if (v !== undefined && v !== null) frontmatter[k] = v;
    }

    const output = matter.stringify(linkedBody, frontmatter);
    await writeFile(join(linkedDir, `${page.slug}.md`), output);
  }

  console.log(`Total wikilinks injected: ${totalLinks}`);
  console.log(`Average links per page: ${(totalLinks / pages.length).toFixed(1)}`);
  console.log(`\nLinked pages written to: ${linkedDir}`);
}

// CLI entrypoint
if (import.meta.main) {
  const repoSlug = process.argv[2] || "garrytan_gbrain";
  injectLinks(repoSlug).catch(console.error);
}
