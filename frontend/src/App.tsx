import { useState, useEffect, useCallback } from "react";
import type { BoardState, Ticket } from "./types";
import { Header } from "./components/Header";
import { Board } from "./components/Board";
import { TicketDetail } from "./components/TicketDetail";
import { Graph3D } from "./components/Graph3D";
import { Sidebar } from "./components/Sidebar";
import { CreateIssueModal } from "./components/CreateIssueModal";

type View = "board" | "graph";

interface RepoEntry {
  slug: string;
  repo: string;
  status: "ready" | "ingesting" | "error";
  ingestedAt?: string;
  error?: string;
}

export default function App() {
  const [board, setBoard] = useState<BoardState>({
    sprints: [],
    tickets: [],
    contributors: [],
  });
  const [view, setView] = useState<View>("board");
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [generating, setGenerating] = useState(false);
  const [repos, setRepos] = useState<RepoEntry[]>([]);
  const [selectedRepo, setSelectedRepo] = useState("garrytan_gbrain");
  const [addingRepo, setAddingRepo] = useState(false);
  const [showCreateIssue, setShowCreateIssue] = useState(false);
  const [creatingIssue, setCreatingIssue] = useState(false);
  const [createIssueResult, setCreateIssueResult] = useState<any>(null);

  const fetchRepos = useCallback(async () => {
    try {
      const res = await fetch("/api/repos");
      if (res.ok) {
        const data = await res.json();
        setRepos(data);
      }
    } catch {}
  }, []);

  const fetchBoard = useCallback(async () => {
    try {
      const res = await fetch(`/api/board?repo=${selectedRepo}`);
      if (res.ok) setBoard(await res.json());
    } catch {}
  }, [selectedRepo]);

  useEffect(() => { fetchRepos(); }, [fetchRepos]);
  useEffect(() => { fetchBoard(); }, [fetchBoard]);

  const handleSelectRepo = (slug: string) => {
    setSelectedRepo(slug);
    setSelectedTicket(null);
  };

  const handleAddRepo = async (repoName: string) => {
    setAddingRepo(true);
    try {
      const res = await fetch("/api/repos/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repo: repoName }),
      });
      if (res.ok) {
        const data = await res.json();
        await fetchRepos();
        setSelectedRepo(data.slug);
        pollRepoStatus(data.slug);
      }
    } finally {
      setAddingRepo(false);
    }
  };

  const handleDeleteRepo = async (slug: string) => {
    try {
      const res = await fetch(`/api/repos/${slug}`, { method: "DELETE" });
      if (res.ok) {
        await fetchRepos();
        if (selectedRepo === slug) {
          const remaining = repos.filter((r) => r.slug !== slug);
          setSelectedRepo(remaining[0]?.slug || "");
        }
      }
    } catch {}
  };

  const pollRepoStatus = (slug: string) => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/repos/${slug}/status`);
        if (res.ok) {
          const data = await res.json();
          if (data.status === "ready" || data.status === "error") {
            clearInterval(interval);
            await fetchRepos();
            if (data.status === "ready") {
              fetchBoard();
            }
          }
        }
      } catch {
        clearInterval(interval);
      }
    }, 5000);
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/generate/sprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maxTickets: 10, includeAgentPrompts: true, repo: selectedRepo }),
      });
      if (res.ok) await fetchBoard();
    } finally {
      setGenerating(false);
    }
  };

  const handleCreateIssue = async (data: { title: string; description: string; priority: string }) => {
    setCreatingIssue(true);
    try {
      const res = await fetch(`/api/repos/${selectedRepo}/issues/route`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const result = await res.json();
        setCreateIssueResult(result);
        await fetchBoard();
      }
    } finally {
      setCreatingIssue(false);
    }
  };

  const handleCloseCreateIssue = () => {
    setShowCreateIssue(false);
    setCreateIssueResult(null);
  };

  const handleMoveTicket = async (ticketId: string, status: Ticket["status"]) => {
    setBoard((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) =>
        t.id === ticketId ? { ...t, status } : t
      ),
    }));
    await fetch(`/api/tickets/${ticketId}/move`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  };

  return (
    <div className="h-screen flex flex-col">
      <Header
        view={view}
        onViewChange={setView}
        sprint={board.sprints[0]}
        onGenerate={handleGenerate}
        generating={generating}
        onCreateIssue={() => setShowCreateIssue(true)}
      />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          sprint={board.sprints[0]}
          contributors={board.contributors}
          ticketCount={board.tickets.length}
          repos={repos}
          selectedRepo={selectedRepo}
          onSelectRepo={handleSelectRepo}
          onAddRepo={handleAddRepo}
          onDeleteRepo={handleDeleteRepo}
          addingRepo={addingRepo}
        />
        <main className="flex-1 overflow-hidden">
          {view === "board" ? (
            <Board
              tickets={board.tickets}
              onSelectTicket={setSelectedTicket}
              onMoveTicket={handleMoveTicket}
            />
          ) : (
            <Graph3D repoSlug={selectedRepo} />
          )}
        </main>
      </div>
      {selectedTicket && (
        <TicketDetail
          ticket={selectedTicket}
          contributors={board.contributors}
          onClose={() => setSelectedTicket(null)}
          onMove={handleMoveTicket}
        />
      )}
      {showCreateIssue && (
        <CreateIssueModal
          onClose={handleCloseCreateIssue}
          onSubmit={handleCreateIssue}
          submitting={creatingIssue}
          result={createIssueResult}
        />
      )}
    </div>
  );
}
