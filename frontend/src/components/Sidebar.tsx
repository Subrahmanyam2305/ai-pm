import { useState } from "react";
import type { Sprint, Contributor } from "../types";

interface RepoEntry {
  slug: string;
  repo: string;
  status: "ready" | "ingesting" | "error";
  ingestedAt?: string;
  error?: string;
}

interface SidebarProps {
  sprint?: Sprint;
  contributors: Contributor[];
  ticketCount: number;
  repos: RepoEntry[];
  selectedRepo: string;
  onSelectRepo: (slug: string) => void;
  onAddRepo: (repo: string) => void;
  onDeleteRepo: (slug: string) => void;
  addingRepo: boolean;
}

export function Sidebar({
  sprint,
  contributors,
  ticketCount,
  repos,
  selectedRepo,
  onSelectRepo,
  onAddRepo,
  onDeleteRepo,
  addingRepo,
}: SidebarProps) {
  const [newRepo, setNewRepo] = useState("");

  const handleAdd = () => {
    const trimmed = newRepo.trim();
    if (trimmed && trimmed.includes("/")) {
      onAddRepo(trimmed);
      setNewRepo("");
    }
  };

  return (
    <aside className="w-60 bg-white border-r border-gray-100 shrink-0 overflow-y-auto hidden lg:block">
      <div className="p-5">
        {/* Repos section */}
        <div className="mb-6">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
            Repositories
          </h3>
          <div className="space-y-1 mb-3">
            {repos.map((r) => (
              <div
                key={r.slug}
                className={`group w-full text-left px-3 py-2 rounded-lg text-[12px] font-medium transition-all cursor-pointer ${
                  selectedRepo === r.slug
                    ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => onSelectRepo(r.slug)}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      r.status === "ready"
                        ? "bg-green-400"
                        : r.status === "ingesting"
                        ? "bg-yellow-400 animate-pulse"
                        : "bg-red-400"
                    }`}
                  />
                  <span className="truncate flex-1">{r.repo}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Delete board for ${r.repo}?`)) {
                        onDeleteRepo(r.slug);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 w-5 h-5 flex items-center justify-center rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all flex-shrink-0"
                    title="Delete board"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                {r.status === "ingesting" && (
                  <span className="text-[9px] text-yellow-600 ml-4">ingesting...</span>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={newRepo}
              onChange={(e) => setNewRepo(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder="owner/repo"
              className="flex-1 min-w-0 px-2.5 py-1.5 text-[11px] border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-300 focus:border-blue-300"
              disabled={addingRepo}
            />
            <button
              onClick={handleAdd}
              disabled={addingRepo || !newRepo.trim().includes("/")}
              className="px-2.5 py-1.5 text-[10px] font-semibold bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              {addingRepo ? "..." : "Add"}
            </button>
          </div>
        </div>

        {/* Sprint section */}
        <div className="mb-6">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
            Current Sprint
          </h3>
          {sprint ? (
            <div className="animate-fadeIn">
              <p className="text-[14px] font-semibold text-gray-900 leading-tight">{sprint.name}</p>
              <p className="text-[12px] text-gray-500 mt-2 leading-relaxed">{sprint.goal}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-[11px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  {ticketCount} tickets
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
              <p className="text-[12px] text-gray-400">No sprint yet. Click &quot;Generate Sprint&quot; to start.</p>
            </div>
          )}
        </div>

        {/* Team section */}
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
            Team ({contributors.length})
          </h3>
          <div className="space-y-3">
            {contributors.slice(0, 10).map((c) => (
              <div key={c.login} className="group">
                <div className="flex items-center gap-2.5">
                  {c.avatar ? (
                    <img src={c.avatar} className="w-6 h-6 rounded-full ring-1 ring-gray-100" alt={c.login} />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-[9px] font-bold text-gray-500 ring-1 ring-gray-100">
                      {c.login[0].toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-gray-700 truncate">{c.login}</p>
                    <p className="text-[10px] text-gray-400">{c.prCount || c.commitCount} {c.prCount ? "PRs" : "commits"}</p>
                  </div>
                </div>
                {c.expertise && c.expertise.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5 ml-8">
                    {c.expertise.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Powered by section */}
        <div className="mt-8 pt-5 border-t border-gray-100">
          <p className="text-[10px] uppercase tracking-widest text-gray-300 font-bold mb-2">Powered by</p>
          <div className="space-y-1.5 text-[11px] text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              GBrain Knowledge Graph
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              ZeroEntropy Embeddings
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              AWS Bedrock (Claude)
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
