import type { Ticket } from "../types";

const PRIORITY_CONFIG: Record<Ticket["priority"], { color: string; bg: string; icon: string }> = {
  critical: { color: "#de350b", bg: "#ffebe6", icon: "⬆⬆" },
  high: { color: "#ff5630", bg: "#ffebe6", icon: "⬆" },
  medium: { color: "#ff991f", bg: "#fffae6", icon: "━" },
  low: { color: "#0065ff", bg: "#deebff", icon: "⬇" },
};

const TYPE_CONFIG: Record<Ticket["type"], { color: string; bg: string }> = {
  bug: { color: "#de350b", bg: "#ffebe6" },
  feature: { color: "#006644", bg: "#e3fcef" },
  improvement: { color: "#0747a6", bg: "#deebff" },
  chore: { color: "#403294", bg: "#eae6ff" },
  spike: { color: "#ff8b00", bg: "#fffae6" },
};

interface TicketCardProps {
  ticket: Ticket;
  onClick: () => void;
}

export function TicketCard({ ticket, onClick }: TicketCardProps) {
  const priority = PRIORITY_CONFIG[ticket.priority];
  const type = TYPE_CONFIG[ticket.type];

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200/80 p-3.5 cursor-pointer hover:border-blue-200 hover:shadow-md transition-all duration-150 select-none active:scale-[0.98] group"
    >
      <p className="text-[13px] text-gray-900 leading-snug mb-3 font-medium group-hover:text-blue-900 transition-colors">
        {ticket.title}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded"
            style={{ color: priority.color, background: priority.bg }}
            title={ticket.priority}
          >
            {priority.icon}
          </span>
          <span
            className="text-[10px] px-1.5 py-0.5 rounded font-medium"
            style={{ color: type.color, background: type.bg }}
          >
            {ticket.type}
          </span>
          {ticket.storyPoints && (
            <span className="text-[10px] text-gray-400 bg-gray-100 rounded px-1.5 py-0.5 font-medium">
              {ticket.storyPoints}sp
            </span>
          )}
        </div>

        {ticket.assignee && (
          <div
            className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-[10px] font-bold text-blue-700 ring-2 ring-white"
            title={ticket.assignee}
          >
            {ticket.assignee[0].toUpperCase()}
          </div>
        )}
      </div>
    </div>
  );
}
