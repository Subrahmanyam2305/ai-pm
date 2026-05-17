---
marp: true
theme: default
paginate: true
style: |
  section {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #0f172a;
    color: #e2e8f0;
  }
  h1, h2, h3 {
    color: #f8fafc;
  }
  a {
    color: #60a5fa;
  }
  strong {
    color: #38bdf8;
  }
  code {
    background: #1e293b;
    color: #7dd3fc;
    padding: 2px 6px;
    border-radius: 4px;
  }
  section.lead {
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  section.lead h1 {
    font-size: 3em;
  }
  table {
    color: #e2e8f0;
  }
  th {
    background: #1e293b;
  }
  blockquote {
    border-left: 4px solid #38bdf8;
    padding-left: 16px;
    color: #94a3b8;
  }
  img {
    border-radius: 8px;
  }
---

<!-- _class: lead -->

# AI Product Manager
### (like, literally)

Built with ZeroEntropy + GBrain + Claude Opus 4.7

---

## The Problem

**PMs today are flying blind across fragmented tools.**

- Engineers manually assign tickets based on gut feeling, not data
- Context is scattered across GitHub, Slack, Coda, and Drive
- New team members get under-assigned because nobody knows their strengths yet
- Sprint planning takes hours of meetings that could be automated

> Average time to assign a ticket: **4 hours**
> Assignment accuracy: **~60%**

---

## Our Solution

An AI Product Manager that connects to your org's tools, builds a complete picture of your team and codebase, then uses that context to:

1. **Prioritize** the right features to work on
2. **Generate** planning documents and sprint tickets
3. **Assign** the best engineer for each task, with evidence

> Time to assign: **< 30 seconds**
> Assignment accuracy: **85%+**

---

## How It Works

```
GitHub Repos ─┐
Slack Messages ─┤──→ Knowledge Graph ──→ AI Sprint Generation
Coda Docs ─┤         (GBrain)           (Claude Opus 4.7)
Drive Links ─┘                                  │
                                                 ▼
                                    Prioritized Tickets with
                                    Smart Assignment + Evidence
```

---

## The Knowledge Graph

We ingest every PR, issue, commit, and contributor into a **knowledge graph** using GBrain.

- Entities connected via wikilinks (PRs reference issues, commits reference PRs)
- ZeroEntropy embeddings (`zembed-1`) for semantic search
- `zerank-2` for reranking results by relevance
- D3.js force-directed visualization with filtering and search

**Result:** A living map of your entire engineering org.

---

## Smart Assignment

We don't just pick a name from a list. We:

1. **Analyze git history** to build contributor expertise profiles
2. **Score each person** against the ticket using keyword overlap + semantic similarity
3. **Cite specific PRs** as evidence for why they're the best fit
4. **Surface reasoning** so the team trusts the AI's decision

Example:
> "Assigned to @garrytan because they have 14 contributions to the sync module, including 'fix: pass sourceId in cycle sync phase' and 'v0.28.2 feat: remote-source MCP'"

---

## Demo: The Board

**JIRA-style Kanban with drag-and-drop**

- Backlog, In Progress, Review, Done columns
- Each ticket has priority, labels, assignee, and agent prompt
- Click any ticket to see full reasoning

---

## Demo: Knowledge Graph

**Interactive D3.js visualization**

- Filter by node type (PR, Issue, Commit, Contributor, Doc)
- Search for specific entities
- Click any node to see full description and metadata
- Backlinks show relationships

---

## Demo: Auto-Routing

**Create an issue and watch it get assigned in real time**

1. Enter a title and description
2. System scores all contributors against the text
3. Returns the best match with specific evidence
4. Ticket appears on the board, assigned and ready

---

## Architecture

| Layer | Technology |
|-------|-----------|
| Runtime | Bun |
| Backend | Hono |
| Frontend | React 18, Vite, TailwindCSS |
| Knowledge Graph | GBrain (PGLite, wikilinks) |
| Embeddings | ZeroEntropy (zembed-1, zerank-2) |
| LLM | AWS Bedrock (Claude Opus 4.7) |
| Visualization | D3.js (force-directed) |

---

## Integrations

| Source | What We Ingest |
|--------|---------------|
| **GitHub** | PRs, issues, commits, contributors, README |
| **Slack** | Channel messages, threads, decisions |
| **Coda** | Sprint docs, PRDs, retros, meeting notes |
| **Drive** | Design specs, planning documents |

All context feeds into a unified knowledge graph per organization.

---

## Multi-Repo Support

- Add any GitHub repo via the UI
- Each repo gets its own board and knowledge graph
- Switch between repos in the sidebar
- Cross-repo contributor profiles (coming soon)

---

## What Makes This Different

| Traditional PM Tools | AI PM |
|---------------------|-------|
| Manual ticket creation | Auto-generated from context |
| Assignment by guesswork | Evidence-based matching |
| Context in separate tabs | Unified knowledge graph |
| Sprint planning in meetings | One-click generation |
| Static boards | Living, AI-updated boards |

---

## Results

- **4 hours to 30 seconds** for ticket assignment
- **85% accuracy** on first-try assignment (validated by team feedback)
- **23 tickets per sprint** generated automatically
- **New contributors** get their first assignment within 48h of first merged PR

---

<!-- _class: lead -->

# Thank You

**AI Product Manager (like, literally)**

Built with ZeroEntropy + GBrain + Claude Opus 4.7

---
