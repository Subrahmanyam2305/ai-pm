import { useState } from "react";

interface CreateIssueModalProps {
  onClose: () => void;
  onSubmit: (data: { title: string; description: string; priority: string }) => Promise<void>;
  submitting: boolean;
  result: { ticket: any; matchDetails: any } | null;
}

export function CreateIssueModal({ onClose, onSubmit, submitting, result }: CreateIssueModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onSubmit({ title: title.trim(), description: description.trim(), priority });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-[560px] max-w-[90vw] max-h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-fadeIn flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-bold text-gray-900">Create Issue</h2>
            <p className="text-[11px] text-gray-400 mt-0.5">AI will auto-route to the best contributor</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 block">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Add CJK tokenization support for search"
                  className="w-full px-3.5 py-2.5 text-[13px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                  autoFocus
                  disabled={submitting}
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 block">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail - the more context, the better the auto-routing..."
                  rows={4}
                  className="w-full px-3.5 py-2.5 text-[13px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300 resize-none"
                  disabled={submitting}
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 block">Priority</label>
                <div className="flex gap-2">
                  {["low", "medium", "high", "critical"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg border transition-all capitalize ${
                        priority === p
                          ? p === "critical" ? "bg-red-50 border-red-200 text-red-700"
                          : p === "high" ? "bg-orange-50 border-orange-200 text-orange-700"
                          : p === "medium" ? "bg-blue-50 border-blue-200 text-blue-700"
                          : "bg-gray-50 border-gray-200 text-gray-700"
                          : "border-gray-200 text-gray-400 hover:border-gray-300"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !title.trim()}
                className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-[13px] font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Routing to best contributor...
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                    Create &amp; Auto-Route
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="animate-fadeIn">
              {/* Success state */}
              <div className="text-center mb-5">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-[14px] font-bold text-gray-900">Issue Routed Successfully</h3>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 mb-4">
                <p className="text-[13px] font-semibold text-gray-900 mb-1">{result.ticket.title}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">
                    {result.ticket.priority}
                  </span>
                  <span className="text-[11px] text-gray-500">Assigned to</span>
                  <span className="text-[12px] font-bold text-gray-800">@{result.ticket.assignee}</span>
                </div>
              </div>

              {/* Assignment reasoning */}
              <div className="mb-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Why this person?</h4>
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-lg p-3">
                  <p className="text-[12px] text-indigo-800 leading-relaxed">{result.ticket.assignmentReasoning}</p>
                </div>
              </div>

              {/* Match details */}
              {result.matchDetails && (
                <div className="mb-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Expertise Match</h4>
                  <div className="space-y-1.5">
                    {result.matchDetails.matchedAreas.slice(0, 4).map((area: any, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-[11px]">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${Math.min(area.count * 5, 100)}%` }} />
                        </div>
                        <span className="text-gray-700 font-medium">{area.area}</span>
                        <span className="text-gray-400 ml-auto">{area.count} contributions</span>
                      </div>
                    ))}
                  </div>
                  {result.matchDetails.relevantPRs.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-[10px] font-bold uppercase text-gray-400 mb-1.5">Relevant PRs</p>
                      {result.matchDetails.relevantPRs.slice(0, 3).map((pr: string, i: number) => (
                        <p key={i} className="text-[11px] text-gray-600 py-0.5 truncate">&bull; {pr}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={onClose}
                className="w-full px-4 py-2.5 bg-gray-100 text-gray-700 text-[12px] font-semibold rounded-lg hover:bg-gray-200 transition-colors"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
