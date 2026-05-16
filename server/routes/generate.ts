import { Hono } from "hono";
import { streamSSE } from "hono/streaming";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { generateSprint } from "../../scripts/generate-sprint";

export const generateRoutes = new Hono();

generateRoutes.post("/sprint", async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { maxTickets, focusAreas, includeAgentPrompts, repo } = body;
  const repoSlug = repo || "garrytan_gbrain";

  const result = await generateSprint({
    maxTickets,
    focusAreas,
    includeAgentPrompts: includeAgentPrompts !== false,
  }, repoSlug);

  const repoDir = join(import.meta.dir, "..", "..", "data", "repos", repoSlug);
  await mkdir(repoDir, { recursive: true });
  await writeFile(join(repoDir, "current-sprint.json"), JSON.stringify(result, null, 2));

  return c.json(result);
});

generateRoutes.get("/sprint/stream", (c) => {
  const repoSlug = c.req.query("repo") || "garrytan_gbrain";

  return streamSSE(c, async (stream) => {
    await stream.writeSSE({ data: JSON.stringify({ status: "starting" }), event: "status" });

    try {
      const result = await generateSprint({ includeAgentPrompts: true }, repoSlug);

      for (const ticket of result.tickets) {
        await stream.writeSSE({
          data: JSON.stringify(ticket),
          event: "ticket",
        });
      }

      await stream.writeSSE({
        data: JSON.stringify(result.sprint),
        event: "sprint",
      });

      await stream.writeSSE({
        data: JSON.stringify({ status: "complete" }),
        event: "status",
      });
    } catch (e: unknown) {
      await stream.writeSSE({
        data: JSON.stringify({ error: (e as Error).message }),
        event: "error",
      });
    }
  });
});
