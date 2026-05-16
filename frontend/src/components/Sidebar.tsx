import type { Sprint, Contributor } from "../types";

interface SidebarProps {
  sprint?: Sprint;
  contributors: Contributor[];
  ticketCount: number;
}

export function Sidebar({ sprint, contributors, ticketCount }: SidebarProps) {
  return (
    <aside className="w-60 bg-white border-r border-gray-100 shrink-0 overflow-y-auto hidden lg:block">
      <div className="p-5">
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
