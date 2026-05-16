import { Hono } from "hono";
import { readFile } from "fs/promises";
import { join } from "path";
import type { BoardState } from "../types";

export const boardRoutes = new Hono();

boardRoutes.get("/", async (c) => {
  const repoSlug = c.req.query("repo") || "garrytan_gbrain";
  const repoDir = join(import.meta.dir, "..", "..", "data", "repos", repoSlug);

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

  const board: BoardState = {
    sprints: sprint ? [sprint] : [],
    tickets: tickets as BoardState["tickets"],
    contributors: contributors as BoardState["contributors"],
    timeline: [],
  };

  return c.json(board);
});
