import { useState, useEffect, useCallback } from "react";
import type { BoardState, Ticket } from "./types";
import { Header } from "./components/Header";
import { Board } from "./components/Board";
import { TicketDetail } from "./components/TicketDetail";
import { Graph3D } from "./components/Graph3D";
import { Sidebar } from "./components/Sidebar";

type View = "board" | "graph";

export default function App() {
  const [board, setBoard] = useState<BoardState>({
    sprints: [],
    tickets: [],
    contributors: [],
  });
  const [view, setView] = useState<View>("board");
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [generating, setGenerating] = useState(false);

  const fetchBoard = useCallback(async () => {
    try {
      const res = await fetch("/api/board");
      if (res.ok) setBoard(await res.json());
    } catch {}
  }, []);

  useEffect(() => { fetchBoard(); }, [fetchBoard]);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/generate/sprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maxTickets: 10, includeAgentPrompts: true }),
      });
      if (res.ok) await fetchBoard();
    } finally {
      setGenerating(false);
    }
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
      />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          sprint={board.sprints[0]}
          contributors={board.contributors}
          ticketCount={board.tickets.length}
        />
        <main className="flex-1 overflow-hidden">
          {view === "board" ? (
            <Board
              tickets={board.tickets}
              onSelectTicket={setSelectedTicket}
              onMoveTicket={handleMoveTicket}
            />
          ) : (
            <Graph3D />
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
    </div>
  );
}
