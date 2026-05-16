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
- [GBrain](https://github.com/garrytan/gbrain) (knowledge graph engine)
- A GitHub personal access token (for repo ingestion)
- AWS credentials with Bedrock access (for LLM-powered sprint generation)
- Optional: ZeroEntropy API key (for semantic search/embeddings)

## Installation

### 1. Install Bun

```bash
curl -fsSL https://bun.sh/install | bash
```

After installation, add Bun to your PATH (add to `~/.zshrc` or `~/.bashrc`):

```bash
export PATH="$HOME/.bun/bin:$PATH"
```

### 2. Install GBrain

GBrain is the knowledge graph engine that powers the entity/relationship mapping.

```bash
# Install globally via bun
bun install -g gbrain

# Verify installation
gbrain --version
# Should output: gbrain 0.35.x.x
```

### 3. Initialize GBrain for the project

```bash
# From the ai-pm directory, create a local GBrain brain using PGLite (no external DB needed)
cd ai-pm
mkdir -p .gbrain-data
GBRAIN_HOME=$(pwd)/.gbrain-data gbrain init --pglite
```

This creates a self-contained PGLite database in `.gbrain-data/` — no Postgres server required.

### 4. Clone and install the project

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
# Create at: https://github.com/settings/tokens → "Generate new token (classic)"
# Required scopes: repo (read)
GITHUB_TOKEN=ghp_xxxxxxxxxxxx

# AWS Bedrock credentials (for Claude LLM)
# Get from AWS Console → IAM → Security Credentials
# Must have bedrock:InvokeModel permission for us.anthropic.claude-opus-4-7
aws_access_key_id=AKIA...
aws_secret_access_key=xxxxxxxx
aws_session_token=xxxxxxxx

# AWS region where Bedrock is available
AWS_REGION=us-east-1

# Optional: ZeroEntropy for embeddings
ZEROENTROPY_API_KEY=ze_xxxx

# GBrain home directory (absolute path)
GBRAIN_HOME=/absolute/path/to/ai-pm/.gbrain-data
```

**Note:** If your `aws_session_token` contains `+` or `=` characters, the app handles this correctly via manual `.env` parsing (Bun's auto-loader can mangle these).

## Quick Start (end-to-end)

```bash
# 1. Install prerequisites
curl -fsSL https://bun.sh/install | bash
export PATH="$HOME/.bun/bin:$PATH"
bun install -g gbrain

# 2. Clone and setup
git clone git@github.com:Subrahmanyam2305/ai-pm.git
cd ai-pm
bun install
cd frontend && bun install && cd ..

# 3. Configure
cp .env.example .env
# Edit .env with your GitHub token and AWS credentials

# 4. Initialize GBrain
mkdir -p .gbrain-data
GBRAIN_HOME=$(pwd)/.gbrain-data gbrain init --pglite

# 5. Ingest a repo (e.g., garrytan/gbrain)
bun run scripts/ingest.ts garrytan/gbrain

# 6. Build knowledge graph links
bun run scripts/inject-links.ts garrytan_gbrain

# 7. Build contributor expertise profiles
bun run scripts/build-expertise.ts garrytan_gbrain

# 8. Build frontend and start server
cd frontend && bun run build && cd ..
bun run server

# Open http://localhost:3456
```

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

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `zsh: command not found: bun` | Add `export PATH="$HOME/.bun/bin:$PATH"` to your `~/.zshrc` and restart terminal |
| `zsh: command not found: gbrain` | Run `bun install -g gbrain` — the binary lands in `~/.bun/bin/` |
| GBrain "database not found" | Run `GBRAIN_HOME=$(pwd)/.gbrain-data gbrain init --pglite` from the `ai-pm` directory |
| Sprint generation hangs/times out | Check your AWS credentials are valid; session tokens expire after 1-12 hours |
| `.env` parsing issues with `+`/`=` | The app does its own manual `.env` parsing — just ensure no extra quotes around values |
| Port 3456 already in use | Kill the existing process: `lsof -ti:3456 \| xargs kill -9` |
| Knowledge graph shows "Loading" forever | Ensure the repo has been fully ingested (check sidebar status shows green) |
| GitHub API rate limit | Use a token with higher limits, or wait for the rate limit window to reset |
