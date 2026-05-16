import { useState, type DragEvent } from "react";
import type { Ticket } from "../types";
import { TicketCard } from "./TicketCard";

interface ColumnProps {
  status: Ticket["status"];
  label: string;
  color: string;
  tickets: Ticket[];
  onSelectTicket: (t: Ticket) => void;
  draggingId: string | null;
  onDragStart: (id: string) => void;
  onDrop: (id: string) => void;
}

export function Column({ status, label, color, tickets, onSelectTicket, draggingId, onDragStart, onDrop }: ColumnProps) {
  const [isOver, setIsOver] = useState(false);

  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsOver(true);
  }

  function handleDragLeave(e: DragEvent) {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsOver(false);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setIsOver(false);
    const ticketId = e.dataTransfer.getData("text/plain");
    if (ticketId) onDrop(ticketId);
  }

  return (
    <div className="flex-1 min-w-[210px] max-w-[280px] flex flex-col">
      <div className="flex items-center gap-2 px-2 pb-2.5">
        <div className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
          {label}
        </span>
        <span className="text-[10px] text-gray-400 bg-gray-200/80 rounded-full w-5 h-5 flex items-center justify-center font-semibold ml-auto">
          {tickets.length}
        </span>
      </div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex-1 overflow-y-auto space-y-2 rounded-xl p-2 transition-all duration-200 ${
          isOver
            ? "bg-blue-50/80 ring-2 ring-blue-300 ring-offset-1"
            : "bg-gray-50/50"
        }`}
      >
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", ticket.id);
              e.dataTransfer.effectAllowed = "move";
              onDragStart(ticket.id);
            }}
            onDragEnd={() => onDragStart("")}
            className={`transition-all duration-150 ${
              draggingId === ticket.id ? "opacity-30 scale-95" : ""
            }`}
          >
            <TicketCard
              ticket={ticket}
              onClick={() => onSelectTicket(ticket)}
            />
          </div>
        ))}
        {tickets.length === 0 && !isOver && (
          <div className="text-center py-10 text-[11px] text-gray-300 font-medium">
            No tickets
          </div>
        )}
        {isOver && (
          <div className="border-2 border-dashed border-blue-300 rounded-lg py-4 text-center text-[11px] text-blue-400 font-medium animate-fadeIn">
            Drop here
          </div>
        )}
      </div>
    </div>
  );
}
