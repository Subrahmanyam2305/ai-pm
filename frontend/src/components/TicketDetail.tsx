import type { Ticket, Contributor } from "../types";
import { useState } from "react";

const STATUSES: { value: Ticket["status"]; label: string; color: string }[] = [
  { value: "backlog", label: "Backlog", color: "#6b778c" },
  { value: "ready", label: "Selected for Dev", color: "#0052cc" },
  { value: "in_progress", label: "In Progress", color: "#ff991f" },
  { value: "review", label: "In Review", color: "#6554c0" },
  { value: "done", label: "Done", color: "#36b37e" },
];

interface TicketDetailProps {
  ticket: Ticket;
  contributors: Contributor[];
  onClose: () => void;
  onMove: (id: string, status: Ticket["status"]) => void;
}

export function TicketDetail({ ticket, contributors, onClose, onMove }: TicketDetailProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const assignee = contributors.find((c) => c.login === ticket.assignee);
  const currentStatus = STATUSES.find((s) => s.value === ticket.status);

  const copyPrompt = () => {
    if (ticket.agentPrompt) {
      navigator.clipboard.writeText(ticket.agentPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative ml-auto w-[640px] max-w-[90vw] bg-white h-full shadow-2xl overflow-y-auto animate-slideIn">
        {/* Top bar */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-gray-400 font-mono bg-gray-50 px-2 py-0.5 rounded">{ticket.id}</span>
            <div
              className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={{ color: currentStatus?.color, background: `${currentStatus?.color}15` }}
            >
              {currentStatus?.label}
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          <h1 className="text-lg font-bold text-gray-900 leading-snug mb-5">{ticket.title}</h1>

          {/* Status + Meta row */}
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <select
              value={ticket.status}
              onChange={(e) => onMove(ticket.id, e.target.value as Ticket["status"])}
              className="text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors"
            >
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
            <span className="text-[11px] px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md font-medium capitalize">
              {ticket.type}
            </span>
            <span className="text-[11px] px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md font-medium capitalize">
              {ticket.priority} priority
            </span>
            {ticket.storyPoints && (
              <span className="text-[11px] px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                {ticket.storyPoints} story points
              </span>
            )}
          </div>

          {/* Description */}
          <Section title="Description">
            <p className="text-[13px] text-gray-700 leading-relaxed">{ticket.description}</p>
          </Section>

          {/* Why this ticket is created? */}
          <Section title="Why this ticket is created?">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-lg p-3">
              <p className="text-[12px] text-amber-900 leading-relaxed">{ticket.reasoning}</p>
            </div>
          </Section>

          {/* Assignee */}
          {ticket.assignee && (
            <Section title="Assignee">
              <div className="flex items-center gap-3">
                {assignee?.avatar ? (
                  <img src={assignee.avatar} className="w-8 h-8 rounded-full ring-2 ring-gray-100" alt="" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-[12px] font-bold text-blue-700">
                    {ticket.assignee[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="text-[13px] font-medium text-gray-800">{ticket.assignee}</p>
                  {assignee?.expertise && assignee.expertise.length > 0 && (
                    <p className="text-[11px] text-gray-400">{assignee.expertise.slice(0, 3).join(", ")}</p>
                  )}
                </div>
              </div>
            </Section>
          )}

          {/* Why assigned to this person? */}
          {ticket.assignee && (
            <Section title="Why I assigned to this person?">
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-lg p-3 mb-3">
                <p className="text-[12px] text-indigo-800 leading-relaxed">
                  {ticket.assignmentReasoning || `${ticket.assignee} was selected based on expertise overlap with the ticket's domain and contribution history.`}
                </p>
              </div>
              {assignee?.recentActivity && assignee.recentActivity.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Evidence: Recent Contributions</p>
                  <div className="space-y-1.5">
                    {assignee.recentActivity.slice(0, 5).map((pr, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] py-1.5 px-2.5 rounded-md bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2684ff" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                        <span className="text-gray-700 leading-snug">{pr}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Section>
          )}

          {/* Labels */}
          {ticket.labels.length > 0 && (
            <Section title="Labels">
              <div className="flex flex-wrap gap-1.5">
                {ticket.labels.map((l) => (
                  <span key={l} className="text-[11px] px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md font-medium">
                    {l}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {/* Sources */}
          {ticket.sources.length > 0 && (
            <Section title="Data Sources">
              <div className="space-y-1.5">
                {ticket.sources.map((src, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-[12px] py-1.5 px-2 rounded-md hover:bg-gray-50">
                    <span className="text-[9px] font-bold uppercase bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded tracking-wide">
                      {src.type}
                    </span>
                    <span className="text-gray-600 truncate flex-1">{src.title}</span>
                    <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-400 rounded-full" style={{ width: `${src.relevance * 100}%` }} />
                    </div>
                    {src.url && (
                      <a href={src.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-700 flex-shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                        </svg>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Agent Prompt */}
          {ticket.agentPrompt && (
            <Section title="Agent Prompt">
              <div className="relative">
                <button
                  onClick={copyPrompt}
                  className="absolute top-2 right-2 text-[10px] font-medium px-2 py-1 rounded bg-white/80 hover:bg-white text-gray-500 hover:text-gray-700 border border-gray-200 transition-all z-10"
                >
                  {copiedPrompt ? "Copied!" : "Copy"}
                </button>
                <pre className="text-[11px] bg-gray-900 text-gray-300 border border-gray-700 rounded-lg p-4 overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
                  {ticket.agentPrompt}
                </pre>
              </div>

              {/* Import buttons */}
              <div className="flex items-center gap-2 mt-3">
                <button className="flex items-center gap-2 px-3.5 py-2 text-[11px] font-semibold bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 17l6-6-6-6" /><path d="M12 19h8" />
                  </svg>
                  Import in Claude Code
                </button>
                <button className="flex items-center gap-2 px-3.5 py-2 text-[11px] font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                  </svg>
                  Cursor
                </button>
                <button className="flex items-center gap-2 px-3.5 py-2 text-[11px] font-semibold bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />
                  </svg>
                  Codex
                </button>
              </div>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5">
      <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
        {title}
      </h3>
      {children}
    </section>
  );
}
