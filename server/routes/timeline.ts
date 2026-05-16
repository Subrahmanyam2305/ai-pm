import { Hono } from "hono";
import { readFile } from "fs/promises";
import { join } from "path";
import type { TimelineEvent, IngestedPage } from "../types";

export const timelineRoutes = new Hono();

timelineRoutes.get("/", async (c) => {
  const dataDir = join(import.meta.dir, "..", "..", "data");
  const events: TimelineEvent[] = [];

  try {
    const raw = await readFile(join(dataDir, "current-sprint.json"), "utf-8");
    const { tickets } = JSON.parse(raw);

    events.push({
      date: new Date().toISOString(),
      type: "sprint_generated",
      title: "Sprint Generated",
      description: `Generated ${tickets?.length || 0} tickets from repository analysis`,
      relatedTickets: tickets?.map((t: { id: string }) => t.id) || [],
    });
  } catch {
    // No sprint yet
  }

  // Build timeline from ingested data
  try {
    const summary = await readFile(join(dataDir, "ingest-summary.json"), "utf-8");
    const data = JSON.parse(summary);
    events.push({
      date: data.ingestedAt,
      type: "ingestion",
      title: "Repository Ingested",
      description: `Ingested ${data.counts.total} pages from ${data.repo}`,
    });
  } catch {
    // No ingestion yet
  }

  events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return c.json(events);
});
