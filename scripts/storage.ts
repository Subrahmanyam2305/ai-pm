import matter from "gray-matter";
import { mkdir, writeFile, readdir, readFile } from "fs/promises";
import { join } from "path";
import type { IngestedPage } from "../server/types";

const DATA_DIR = join(import.meta.dir, "..", "data", "pages");

export async function savePages(pages: IngestedPage[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });

  for (const page of pages) {
    const typeDir = join(DATA_DIR, page.type);
    await mkdir(typeDir, { recursive: true });

    const raw = {
      title: page.title,
      type: page.type,
      slug: page.slug,
      createdAt: page.createdAt,
      ...page.metadata,
    };

    // Filter out undefined/null values and non-serializable objects
    const frontmatter: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(raw)) {
      if (v !== undefined && v !== null && typeof v !== "function") {
        frontmatter[k] = v;
      }
    }

    const content = matter.stringify(page.body || "", frontmatter);
    await writeFile(join(typeDir, `${page.slug}.md`), content);
  }

  console.log(`[storage] Saved ${pages.length} pages to ${DATA_DIR}`);
}

export async function loadAllPages(): Promise<IngestedPage[]> {
  const pages: IngestedPage[] = [];

  try {
    const types = await readdir(DATA_DIR);
    for (const type of types) {
      const typeDir = join(DATA_DIR, type);
      const files = await readdir(typeDir);

      for (const file of files) {
        if (!file.endsWith(".md")) continue;
        const raw = await readFile(join(typeDir, file), "utf-8");
        const { data, content } = matter(raw);

        pages.push({
          slug: data.slug || file.replace(".md", ""),
          type: data.type || type,
          title: data.title || "",
          body: content,
          metadata: data,
          createdAt: data.createdAt || new Date().toISOString(),
        });
      }
    }
  } catch {
    console.log("[storage] No existing pages found");
  }

  return pages;
}

export async function exportForGBrain(pages: IngestedPage[]): Promise<string[]> {
  const gbrainDir = join(import.meta.dir, "..", "data", "gbrain-export");
  await mkdir(gbrainDir, { recursive: true });

  const exported: string[] = [];

  for (const page of pages) {
    const frontmatter = {
      title: page.title,
      type: page.type,
      tags: [page.type, ...(page.metadata.labels as string[] || [])].filter(Boolean),
    };

    const content = matter.stringify(page.body, frontmatter);
    const filename = `${page.slug}.md`;
    await writeFile(join(gbrainDir, filename), content);
    exported.push(filename);
  }

  console.log(`[gbrain-export] Exported ${exported.length} pages for GBrain import`);
  return exported;
}
