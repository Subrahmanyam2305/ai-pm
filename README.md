# AI PM

AI-powered Project Manager that ingests GitHub repositories, builds a knowledge graph with GBrain, and automatically generates prioritized sprint tickets with intelligent contributor assignment.

## Features

- **Multi-repo support** - Add any GitHub repo via the UI; each gets its own board and knowledge graph
- **Knowledge Graph** - D3.js force-directed graph visualizing PRs, issues, commits, and contributors with wikilink connections
- **Smart Sprint Generation** - Uses AWS Bedrock (Claude) to analyze open issues and generate prioritized tickets
- **Auto-routing** - Create an issue and the system automatically assigns it to the best contributor based on expertise analysis
- **Rich Assignment Reasoning** - Every assignment cites specific PRs and contribution counts as evidence
- **JIRA-style Board** - Drag-and-drop Kanban with backlog, in-progress, review, and done columns

## Prerequisites

- [Bun](https://bun.sh) v1.1+
- A GitHub personal access token (for repo ingestion)
- AWS credentials with Bedrock access (for LLM-powered sprint generation)
- Optional: ZeroEntropy API key (for semantic search/embeddings)

## Installation

```bash
# Clone the repo
git clone git@github.com:Subrahmanyam2305/ai-pm.git
cd ai-pm

# Install backend dependencies
bun install

# Install frontend dependencies
cd frontend && bun install && cd ..

# Copy environment variables
cp .env.example .env
```

## Configuration

Edit `.env` with your credentials:

```env
# GitHub token (needs repo read access)
GITHUB_TOKEN=ghp_xxxxxxxxxxxx

# AWS Bedrock credentials (for Claude LLM)
aws_access_key_id=AKIA...
aws_secret_access_key=xxxxxxxx
aws_session_token=xxxxxxxx

# Optional: ZeroEntropy for embeddings
ZEROENTROPY_API_KEY=ze_xxxx

# Default repo to ingest (can also add via UI)
TARGET_REPO=owner/repo
```

**Note:** If your `aws_session_token` contains `+` or `=` characters, the app handles this correctly via manual `.env` parsing.

## Running

```bash
# Build the frontend
cd frontend && bun run build && cd ..

# Start the server (serves both API and frontend)
bun run server
```

The app will be available at **http://localhost:3456**

### Development mode

```bash
# Terminal 1: Backend with hot reload
bun run dev

# Terminal 2: Frontend dev server (with HMR)
cd frontend && bun run dev
```

## Ingesting a Repository

### Via the UI
1. In the left sidebar, type `owner/repo` in the "Add Repo" input
2. Click "Add" — ingestion runs in the background
3. The status indicator turns green when ready

### Via CLI
```bash
# Ingest a specific repo
bun run scripts/ingest.ts owner/repo

# Run link injection (creates knowledge graph connections)
bun run scripts/inject-links.ts owner_repo

# Build contributor expertise profiles
bun run scripts/build-expertise.ts owner_repo
```

## Generating a Sprint

### Via the UI
Click the **"Generate Sprint"** button in the header. This calls AWS Bedrock to analyze the repo's open issues, recent PRs, and contributor expertise to produce prioritized tickets with assignments.

### Via CLI
```bash
bun run scripts/generate-sprint.ts owner_repo
```

## Creating & Auto-Routing Issues

Click **"Create Issue"** in the header, enter a title and description, and submit. The system:
1. Analyzes the text against all contributor expertise profiles
2. Scores each contributor based on keyword overlap with their `areas` map
3. Cites specific PRs from their history as evidence
4. Assigns the ticket and adds it to the board

## Project Structure

```
ai-pm/
├── server/              # Hono backend
│   ├── index.ts         # Server entrypoint
│   └── routes/
│       ├── board.ts     # Board API (tickets, sprint)
│       ├── graph.ts     # Knowledge graph API
│       ├── repos.ts     # Multi-repo management + auto-route
│       ├── generate.ts  # Sprint generation trigger
│       └── ...
├── scripts/
│   ├── ingest.ts        # GitHub data ingestion pipeline
│   ├── github-ingestor.ts  # GitHub API fetcher
│   ├── inject-links.ts  # Wikilink injection for knowledge graph
│   ├── build-expertise.ts  # Contributor expertise profiler
│   ├── generate-sprint.ts  # LLM sprint generation + routing logic
│   └── storage.ts       # Page storage utilities
├── frontend/            # React + Vite + TailwindCSS
│   └── src/
│       ├── App.tsx
│       └── components/
│           ├── Board.tsx        # Kanban board
│           ├── Graph3D.tsx      # Knowledge graph (D3.js)
│           ├── TicketDetail.tsx # Ticket slide-over panel
│           ├── CreateIssueModal.tsx  # Auto-route issue creation
│           ├── Sidebar.tsx      # Repo selector + team
│           └── Header.tsx       # Navigation + actions
├── data/
│   ├── repos.json       # Registry of ingested repos
│   └── repos/
│       └── {owner}_{repo}/
│           ├── pages/           # Raw markdown pages
│           ├── gbrain-linked/   # Pages with wikilinks
│           ├── contributors.json
│           ├── current-sprint.json
│           └── ingest-summary.json
└── .env                 # Credentials (not committed)
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Bun |
| Backend | Hono |
| Frontend | React 18, Vite, TailwindCSS |
| Graph Viz | D3.js (force-directed) |
| LLM | AWS Bedrock (Claude Opus 4.7) |
| Embeddings | ZeroEntropy (zembed-1) |
| Knowledge Graph | GBrain (wikilink-based) |
| GitHub API | Octokit |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/repos` | List all ingested repos |
| POST | `/api/repos/ingest` | Start ingestion for a new repo |
| DELETE | `/api/repos/:slug` | Delete a repo and its data |
| GET | `/api/repos/:slug/status` | Check ingestion status |
| GET | `/api/board?repo=slug` | Get board data (tickets, sprint) |
| POST | `/api/generate/sprint` | Generate sprint via Bedrock |
| POST | `/api/repos/:slug/issues/route` | Auto-route a new issue |
| GET | `/api/graph/edges?repo=slug` | Knowledge graph nodes + edges |
| GET | `/api/graph/node/:slug?repo=slug` | Full node content + metadata |
| GET | `/api/graph/backlinks/:slug?repo=slug` | Backlinks for a node |
