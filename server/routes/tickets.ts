import { Hono } from "hono";
import { readFile, writeFile } from "fs/promises";
import { join } from "path";
import type { Ticket } from "../types";

export const ticketRoutes = new Hono();

const DATA_FILE = join(import.meta.dir, "..", "..", "data", "current-sprint.json");

async function loadTickets(): Promise<Ticket[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw).tickets || [];
  } catch {
    return [];
  }
}

async function saveTickets(tickets: Ticket[]): Promise<void> {
  let data: Record<string, unknown> = {};
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    data = JSON.parse(raw);
  } catch {
    data = { sprint: null };
  }
  data.tickets = tickets;
  await writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

ticketRoutes.get("/", async (c) => {
  const tickets = await loadTickets();
  return c.json(tickets);
});

ticketRoutes.get("/:id", async (c) => {
  const tickets = await loadTickets();
  const ticket = tickets.find((t) => t.id === c.req.param("id"));
  if (!ticket) return c.json({ error: "Not found" }, 404);
  return c.json(ticket);
});

ticketRoutes.patch("/:id", async (c) => {
  const tickets = await loadTickets();
  const idx = tickets.findIndex((t) => t.id === c.req.param("id"));
  if (idx === -1) return c.json({ error: "Not found" }, 404);

  const updates = await c.req.json();
  tickets[idx] = { ...tickets[idx], ...updates };
  await saveTickets(tickets);
  return c.json(tickets[idx]);
});

ticketRoutes.post("/:id/move", async (c) => {
  const tickets = await loadTickets();
  const idx = tickets.findIndex((t) => t.id === c.req.param("id"));
  if (idx === -1) return c.json({ error: "Not found" }, 404);

  const { status } = await c.req.json();
  tickets[idx].status = status;
  await saveTickets(tickets);
  return c.json(tickets[idx]);
});
