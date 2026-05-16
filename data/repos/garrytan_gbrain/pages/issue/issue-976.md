---
title: 'RFC: Memory as a coherent operation surface — three-plane cut of operations.ts'
type: issue
slug: issue-976
createdAt: '2026-05-13T23:44:52Z'
number: 976
state: open
labels: []
author: bradgessler
assignees: []
comments: 1
created_at: '2026-05-13T23:44:52Z'
url: 'https://github.com/garrytan/gbrain/issues/976'
---
# RFC: Memory as a coherent operation surface — three-plane cut of operations.ts

**State**: open | **Labels**: none
**Author**: bradgessler | **Comments**: 1

> **Posting as RFC** — feedback / redirection welcome. If the framing is wrong, the most helpful response is "no, here's how I think about it instead." Trying not to waste your cycles on a thread that's pointed at the wrong star.

## TL;DR

`core/operations.ts` is the foundation; `mcp/server.ts` is generated from it. That's the right spine. The question this RFC raises: **is the operation set internally organized around "memory" as a coherent noun, or is it a mix of memory-shaped operations alongside control-plane things (skills, signals, minions, doctor, takes)?** From the outside it looks like the second. If you agree, we'd love to talk about naming the planes explicitly — purely additive, doesn't change behavior for any current client.

Related PR (smaller, low-controversy): #975 — adds the legacy SSE MCP transport to `serve --http` so SSE-pinned clients (openclaw, older MCP SDK) can connect. That's mostly plumbing. This issue is the bigger design question we wanted to surface separately.

## Context — gbrain.io

We're building **[gbrain.io](https://gbrain.io)** — managed gbrain hosting for workgroups. A team signs up, we provision a Postgres-backed `gbrain serve --http` per workgroup (Fly Machines under the hood), and members point their agents (Claude Desktop, ChatGPT, openclaw, future Hermes, …) at one URL: `https://gbrain.io/brains/<id>/mcp`.

The shape we're enforcing on ourselves:

- **Upstream gbrain runs unchanged.** Same release artifact a DIY user would deploy. Per-tenant Fly app, per-tenant Postgres, per-tenant volume.
- **The mothership is a transport + auth layer, not a tool layer.** It maps a per-org bearer token to the right brain's upstream OAuth `client_credentials`, routes over Fly's private 6PN to `gbrain-app-<id>.flycast:18789/mcp`, and forwards `tools/list` + `tools/call` verbatim.
- **Real LLM provider keys never reach a tenant.** A separate inference proxy on the mothership swaps a per-tenant token for the real `sk-ant-...` / `sk-proj-...` and forwards. The tenant VM sees only the per-tenant token.
- **No tool ever lives on the mothership.** If we feel pulled to add one, that's the smell: the right home is upstream, where every gbrain deployment gets it.

So the "what tools does my agent see when it connects to gbrain.io" question is really **"what tools does upstream `serve --http` expose"** — which is everything in `operations.ts`.

## The dream end state

> A workgroup admin drops `https://gbrain.io/brains/47/mcp` + a bearer token into Claude Desktop / openclaw / Hermes / their custom MCP client. The agent now has the tools to **put stuff into the brain** and **pull stuff out of the brain.** That's it.

We think the spine to deliver that already exists — `operations.ts` → generated MCP. The wobble is on the *operation surface itself.*

## The wobble — read/write isn't actually the cleanest cut

Initial instinct: split operations into "writes" and "reads." Walked away from it because the seam blurs the moment you look hard at it:

- Every write triggers reads (dedup search, similarity link, contradiction check).
- `think`-style reflective writes happen *during* reads (the brain notices a pattern, writes a take).
- Cron-driven consolidation writes happen with no external read or write.

The interesting axis isn't read vs write — it's **who has the judgment**. Three modes, not two:

1. **Primitive write** — *"store this page, here's the markdown, here's the frontmatter."* Caller already decided. This is `put_page` today.
2. **Adjudicated intake** — *"here's a blob (md / pdf / jpg / arbitrary bytes), decide if it matters, store it correctly if so."* The brain does dedup-search, suggests tags from its existing taxonomy, optionally calls its own judgment LLM, and returns one of: `{stored, path, why}` / `{merged, into, why}` / `{skipped, reason}` / `{needs_input, questions}`. This is **the thing we keep wanting and don't see clearly in the current op surface.**
3. **Recall** — *"given a query / time window / tag, surface relevant memory."* Today's `search` / `list_pages` / `get_page`.

Mode 2 is "the brain has opinions about its own intake," which is what makes it a *brain* and not a doc store. The agent uploaded a blob; the brain came back with a decision plus a receipt.

## The bigger wobble — operations.ts contains multiple domains

When we sit with the operation list, what we keep noticing: not everything in there is *about memory*. Some operations are memory (the data plane); others are machinery that acts on or alongside memory (skills, signals, takes, consolidation, doctor) or admin (OAuth clients, request log).

A plausible classification (purely a naming pass — no behavior change):

| Plane | What lives here | Examples |
|---|---|---|
| **Data plane (memory)** | The noun. State the brain holds. | `put_page`, `get_page`, `search`, `list_pages`, `add_tag` … + `intake` (new) |
| **Control plane** | Verbs that act *on* memory. Machinery. | run a skill, fire/observe signals, takes, consolidation, doctor, dream-cycle |
| **Admin plane** | Operating the system itself. | OAuth clients, scopes, request log, magic-link mint, sign-out-everywhere |

**What this would change:**

1. **`operations.ts` gains a `domain` tag per op** — `:memory | :control | :admin`. Doesn't break anything; gives generators something to filter on.
2. **The generated MCP server keeps current behavior** (flat tool list) by default, but `serve --http` can now accept e.g. `--mcp-domains=memory,control` (default: all). Clients that want everything still get everything.
3. **The "drop URL into Claude Desktop, get the right tools" UX cleans up.** A workgroup setting their agent up for *memory* gets the memory tools, not a tool list that includes "run skill" / "fire signal" / "view request log."
4. **Hosted gbrain.io gets a real subset to expose.** Today we forward `tools/list` verbatim. With domains tagged, we can default to memory-only and let power users opt in to control-plane exposure per agent.

This is meant to be **additive and reversible.** If you disagree with the cut, the easy escape is "no, drop the tags, keep the flat surface." We lose nothing.

## On the function-as-contract pattern (which we love about gbrain)

You've already built the right thing here: `operations.ts` is THE contract, every transport (CLI, MCP stdio, MCP streamable HTTP, the SSE one in #975) is generated from it. That means:

- A new operation (e.g., `intake`) → CLI, every MCP transport, and any future transport (an HTTP API for non-MCP clients, a Hermes-shaped wire protocol) gets it for free.
- Sync vs async is a caller's decision, not a contract-shape decision. A CLI user runs `intake` synchronously and waits. An Oban worker on our mothership wraps the same function with retries + rate limits + dead-letter. A "minion" inside gbrain calls the same function from a background process. **The function is the contract; the queue is one possible caller.**

For *most* of intake (< 30s for typical blobs), the synchronous-in-MCP-tools-call shape is fine. If/when a particular workload exceeds that ceiling, an opt-in async mode (`intake(blob, async: true) -> {:job, id}` + `intake_status/1`) is a second mode, not a redesign. We'd rather not preempt that until something actually needs it.

## What we're proposing (lowest-cost version)

Three small things, each landable independently:

1. **Operation domain tags** — add `domain: :memory | :control | :admin` to each entry in `operations.ts`. PR-able as a single mechanical pass; we can draft the classification and submit it for your review/edits.
2. **`intake(blob, opts)` as a memory-domain operation** — the adjudicated path. Spec-design first (a doc + a discussion), implementation second.
3. **`serve --http --mcp-domains=...` filter** — optional flag to scope the generated MCP tool surface. Default: all (today's behavior). Off the critical path; nice-to-have once (1) lands.

## Concrete questions

1. **Does the three-plane cut match how you already think about operations.ts**, or do you see a different seam?
2. **Is `intake(blob, opts)` an operation you want upstream**, or is your model that the agent owns judgment and the brain just stores what it's told?
3. **Anything you'd want us NOT to do upstream because it's hosted-specific** — so we keep the right things in our Phoenix layer and don't pollute yours?
4. **For the operations.ts classification audit** — would you rather see a draft as a discussion in this thread, or as a PR you can review/edit/reject in place?

## Where this hooks into our side

For full context (and to make it easy to audit that we're not asking you to compromise upstream for hosted-specific reasons):

- Mothership source: https://github.com/overtonxyz/gbrain (Phoenix, Elixir, LiveView).
- The MCP proxy is `GBrainWeb.Plugs.MemoryProxy` — ~30 lines of "route, swap bearer for OAuth `client_credentials` access token, forward."
- Per-tenant runtime: same Docker image as upstream `gbrain serve --http`, no patches; just stamped with mothership-set env vars (per-tenant inference token, OAuth issuer URL).
- Inference proxy: separate from MCP; mothership-only; holds the real Anthropic / OpenAI keys. Tenant SDKs send a mothership-minted `gbi_*` token shaped like an API key.

If anything in there looks like we're working around an upstream gap that should just *be* upstream, please call it out — we'd rather close the gap than carry the workaround.

---

**Most useful thing you could say in response:** "The cut is right / the cut is wrong / here's where you're missing something." We'll adjust the proposal based on the answer rather than push through. No code in flight on this yet beyond #975.
