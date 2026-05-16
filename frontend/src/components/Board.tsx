import { useState } from "react";
import type { Ticket } from "../types";
import { Column } from "./Column";

const COLUMNS: { status: Ticket["status"]; label: string; color: string }[] = [
  { status: "backlog", label: "Backlog", color: "#6b778c" },
  { status: "ready", label: "Selected", color: "#0052cc" },
  { status: "in_progress", label: "In Progress", color: "#ff991f" },
  { status: "review", label: "In Review", color: "#6554c0" },
  { status: "done", label: "Done", color: "#36b37e" },
];

interface BoardProps {
  tickets: Ticket[];
  onSelectTicket: (t: Ticket) => void;
  onMoveTicket: (id: string, status: Ticket["status"]) => void;
}

export function Board({ tickets, onSelectTicket, onMoveTicket }: BoardProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);

  return (
    <div className="flex gap-3 p-5 h-full overflow-x-auto">
      {COLUMNS.map((col) => (
        <Column
          key={col.status}
          status={col.status}
          label={col.label}
          color={col.color}
          tickets={tickets.filter((t) => t.status === col.status)}
          onSelectTicket={onSelectTicket}
          draggingId={draggingId}
          onDragStart={setDraggingId}
          onDrop={(id) => {
            onMoveTicket(id, col.status);
            setDraggingId(null);
          }}
        />
      ))}
    </div>
  );
}
