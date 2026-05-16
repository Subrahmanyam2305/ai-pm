import type { Sprint } from "../types";

interface HeaderProps {
  view: "board" | "graph";
  onViewChange: (v: "board" | "graph") => void;
  sprint?: Sprint;
  onGenerate: () => void;
  generating: boolean;
  onCreateIssue: () => void;
}

export function Header({ view, onViewChange, sprint, onGenerate, generating, onCreateIssue }: HeaderProps) {
  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center px-5 shrink-0 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <div>
          <span className="font-bold text-gray-900 text-[15px] tracking-tight">AI PM</span>
          {sprint && (
            <span className="text-[11px] text-gray-400 ml-2 font-medium">{sprint.name}</span>
          )}
        </div>
      </div>

      <nav className="flex items-center ml-10 bg-gray-100 rounded-lg p-0.5">
        <button
          onClick={() => onViewChange("board")}
          className={`px-4 py-1.5 text-[12px] font-medium rounded-md transition-all ${
            view === "board"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Board
        </button>
        <button
          onClick={() => onViewChange("graph")}
          className={`px-4 py-1.5 text-[12px] font-medium rounded-md transition-all ${
            view === "graph"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Knowledge Graph
        </button>
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-gray-400">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse-glow" />
          <span>GBrain Connected</span>
        </div>
        <button
          onClick={onCreateIssue}
          className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-[12px] font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-300 shadow-sm transition-all active:scale-[0.98] flex items-center gap-1.5"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create Issue
        </button>
        <button
          onClick={onGenerate}
          disabled={generating}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-[12px] font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all active:scale-[0.98]"
        >
          {generating ? (
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </span>
          ) : (
            "Generate Sprint"
          )}
        </button>
      </div>
    </header>
  );
}
