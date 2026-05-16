import { useEffect, useRef, useState, useCallback } from "react";
import * as d3 from "d3";

interface RawNode { slug: string; type: string; }
interface RawEdge { from: string; to: string; type: string; }

interface SimNode extends d3.SimulationNodeDatum {
  id: string;
  slug: string;
  type: string;
  connections: number;
}

interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  type: string;
}

const TYPE_COLORS: Record<string, string> = {
  pr: "#2684ff",
  issue: "#ff5630",
  commit: "#6554c0",
  contributor: "#00875a",
  doc: "#ff991f",
};

const ALL_TYPES = ["pr", "issue", "commit", "contributor", "doc"];

function NodeDetail({ node, onClose, repoSlug }: { node: SimNode; onClose: () => void; repoSlug?: string }) {
  const [backlinks, setBacklinks] = useState<{ from_slug: string; link_type: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [metadata, setMetadata] = useState<Record<string, unknown>>({});

  useEffect(() => {
    setLoading(true);
    const repoParam = repoSlug ? `?repo=${repoSlug}` : "";
    Promise.all([
      fetch(`/api/graph/backlinks/${node.slug}${repoParam}`).then((r) => r.json()),
      fetch(`/api/graph/node/${node.slug}${repoParam}`).then((r) => r.json()),
    ])
      .then(([blData, nodeData]) => {
        if (Array.isArray(blData)) setBacklinks(blData);
        setTitle(nodeData.title || node.slug);
        setBody(nodeData.body || "");
        setMetadata(nodeData.metadata || {});
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [node.slug, repoSlug]);

  const color = TYPE_COLORS[node.type] || "#8993a4";

  const getDescription = () => {
    if (!body) return null;
    const lines = body.split("\n").filter((line) => !line.startsWith("# "));
    const cleaned = lines.join("\n").trim();
    if (cleaned.length > 600) return cleaned.slice(0, 600) + "...";
    return cleaned || null;
  };

  const description = getDescription();

  return (
    <div className="absolute top-4 right-4 w-96 max-h-[calc(100%-2rem)] bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden z-20 animate-slideIn flex flex-col">
      <div className="px-4 py-3 flex items-center justify-between flex-shrink-0" style={{ background: `${color}10`, borderBottom: `2px solid ${color}30` }}>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ background: color }} />
          <span className="text-[11px] uppercase font-bold tracking-wide" style={{ color }}>{node.type}</span>
        </div>
        <button onClick={onClose} className="w-6 h-6 rounded-md hover:bg-white/80 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="p-4 overflow-y-auto flex-1">
        {loading ? (
          <div className="flex items-center gap-2 text-[12px] text-gray-400">
            <span className="w-3 h-3 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
            Loading details...
          </div>
        ) : (
          <>
            <h3 className="text-[14px] font-bold text-gray-900 leading-snug mb-1">{title}</h3>
            <p className="text-[10px] text-gray-400 font-mono mb-1">{node.slug}</p>
            <p className="text-[10px] text-gray-400 mb-3">{node.connections} connections in knowledge graph</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {metadata.state && (
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-semibold ${metadata.state === "open" ? "bg-green-50 text-green-700" : metadata.state === "closed" ? "bg-purple-50 text-purple-700" : "bg-gray-100 text-gray-600"}`}>
                  {metadata.state as string}
                </span>
              )}
              {metadata.merged && <span className="text-[9px] px-2 py-0.5 rounded-full font-semibold bg-purple-50 text-purple-700">merged</span>}
              {metadata.author && <span className="text-[9px] px-2 py-0.5 rounded-full font-medium bg-gray-100 text-gray-600">@{metadata.author as string}</span>}
              {(metadata.labels as string[])?.slice(0, 3).map((label) => (
                <span key={label} className="text-[9px] px-2 py-0.5 rounded-full font-medium bg-blue-50 text-blue-600">{label}</span>
              ))}
            </div>
            {description && (
              <div className="mb-4">
                <h4 className="text-[10px] font-bold uppercase text-gray-400 mb-1.5 tracking-widest">Description</h4>
                <div className="text-[11px] text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 rounded-lg p-3 border border-gray-100 max-h-48 overflow-y-auto">{description}</div>
              </div>
            )}
            {metadata.url && (
              <a href={metadata.url as string} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[11px] text-blue-600 hover:text-blue-700 font-medium mb-4">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                View on GitHub
              </a>
            )}
            {backlinks.length > 0 && (
              <div>
                <h4 className="text-[10px] font-bold uppercase text-gray-400 mb-2 tracking-widest">Referenced by ({backlinks.length})</h4>
                <div className="max-h-40 overflow-y-auto space-y-0.5">
                  {backlinks.map((bl, i) => {
                    const blColor = TYPE_COLORS[bl.from_slug.split("-")[0]] || "#8993a4";
                    return (
                      <div key={i} className="flex items-center gap-2 text-[11px] py-1.5 px-2 rounded-md hover:bg-gray-50 transition-colors">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: blColor }} />
                        <span className="text-gray-700 truncate font-mono">{bl.from_slug}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function Graph3D({ repoSlug }: { repoSlug?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState<SimNode | null>(null);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [graphInfo, setGraphInfo] = useState({ nodes: 0, edges: 0 });
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set(ALL_TYPES));
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SimNode[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const allNodesRef = useRef<SimNode[]>([]);
  const nodeGroupRef = useRef<d3.Selection<SVGGElement, SimNode, SVGGElement, unknown> | null>(null);
  const linkRef = useRef<d3.Selection<SVGLineElement, SimLink, SVGGElement, unknown> | null>(null);

  const applyFilters = useCallback((filters: Set<string>, query: string) => {
    const nodeGroup = nodeGroupRef.current;
    const linkSel = linkRef.current;
    if (!nodeGroup || !linkSel) return;

    const matchesSearch = (n: SimNode) => {
      if (!query) return true;
      const q = query.toLowerCase();
      return n.slug.toLowerCase().includes(q) || n.type.toLowerCase().includes(q);
    };

    nodeGroup.transition().duration(300)
      .attr("opacity", (d: SimNode) => {
        if (!filters.has(d.type)) return 0.05;
        if (query && !matchesSearch(d)) return 0.1;
        return 1;
      });

    linkSel.transition().duration(300)
      .attr("stroke-opacity", (l: any) => {
        const srcVisible = filters.has(l.source.type) && matchesSearch(l.source);
        const tgtVisible = filters.has(l.target.type) && matchesSearch(l.target);
        return srcVisible && tgtVisible ? 0.6 : 0.05;
      });
  }, []);

  const handleFilterToggle = (type: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      applyFilters(next, searchQuery);
      return next;
    });
  };

  const handleShowOnlyType = (type: string) => {
    const next = new Set([type]);
    setActiveFilters(next);
    applyFilters(next, searchQuery);
  };

  const handleShowAll = () => {
    const next = new Set(ALL_TYPES);
    setActiveFilters(next);
    applyFilters(next, searchQuery);
  };

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (q.length >= 2) {
      const lower = q.toLowerCase();
      const results = allNodesRef.current
        .filter((n) => n.slug.toLowerCase().includes(lower))
        .slice(0, 10);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
    applyFilters(activeFilters, q);
  };

  const handleSelectSearchResult = (node: SimNode) => {
    setSelectedNode(node);
    setShowSearch(false);
    setSearchQuery("");
    setSearchResults([]);
    applyFilters(activeFilters, "");

    // Zoom to the node
    const svg = d3.select(svgRef.current);
    if (svg.node() && node.x != null && node.y != null) {
      const container = containerRef.current!;
      const width = container.clientWidth;
      const height = container.clientHeight;
      const scale = 2;
      const tx = width / 2 - node.x * scale;
      const ty = height / 2 - node.y * scale;
      svg.transition().duration(600).call(
        (d3.zoom() as any).transform,
        d3.zoomIdentity.translate(tx, ty).scale(scale)
      );
    }
  };

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    if (!svg.node() || !containerRef.current) return;

    const repoParam = repoSlug ? `?repo=${repoSlug}` : "";
    setLoading(true);
    setSelectedNode(null);

    Promise.all([
      fetch(`/api/graph/edges${repoParam}`).then((r) => r.json()),
      fetch(`/api/graph/stats${repoParam}`).then((r) => r.json()),
    ])
      .then(([graph, s]) => {
        setStats(s);
        setLoading(false);
        if (!graph.nodes?.length) return;

        const connectivity = new Map<string, number>();
        for (const e of graph.edges as RawEdge[]) {
          connectivity.set(e.from, (connectivity.get(e.from) || 0) + 1);
          connectivity.set(e.to, (connectivity.get(e.to) || 0) + 1);
        }

        const allNodes: SimNode[] = (graph.nodes as RawNode[])
          .map((n) => ({ id: n.slug, slug: n.slug, type: n.type, connections: connectivity.get(n.slug) || 0 }))
          .filter((n) => n.connections > 0)
          .sort((a, b) => b.connections - a.connections)
          .slice(0, 200);

        allNodesRef.current = allNodes;

        const nodeIds = new Set(allNodes.map((n) => n.id));
        const links: SimLink[] = (graph.edges as RawEdge[])
          .filter((e) => nodeIds.has(e.from) && nodeIds.has(e.to))
          .map((e) => ({ source: e.from, target: e.to, type: e.type }));

        setGraphInfo({ nodes: allNodes.length, edges: links.length });

        const container = containerRef.current!;
        const width = container.clientWidth;
        const height = container.clientHeight;

        svg.attr("viewBox", `0 0 ${width} ${height}`);
        svg.selectAll("*").remove();

        const defs = svg.append("defs");
        Object.entries(TYPE_COLORS).forEach(([type, color]) => {
          const grad = defs.append("radialGradient").attr("id", `grad-${type}`);
          grad.append("stop").attr("offset", "0%").attr("stop-color", color).attr("stop-opacity", 1);
          grad.append("stop").attr("offset", "100%").attr("stop-color", color).attr("stop-opacity", 0.7);
        });

        const g = svg.append("g");

        const zoom = d3.zoom<SVGSVGElement, unknown>()
          .scaleExtent([0.15, 4])
          .on("zoom", (event) => g.attr("transform", event.transform));
        svg.call(zoom);

        const simulation = d3.forceSimulation(allNodes)
          .force("link", d3.forceLink<SimNode, SimLink>(links).id((d) => d.id).distance(50).strength(0.3))
          .force("charge", d3.forceManyBody().strength((d: any) => -80 - d.connections * 10))
          .force("center", d3.forceCenter(width / 2, height / 2))
          .force("collision", d3.forceCollide().radius((d: any) => getRadius(d) + 3))
          .force("x", d3.forceX(width / 2).strength(0.03))
          .force("y", d3.forceY(height / 2).strength(0.03));

        const linkSel = g.append("g")
          .selectAll("line")
          .data(links)
          .join("line")
          .attr("stroke", "#dfe1e6")
          .attr("stroke-opacity", 0.6)
          .attr("stroke-width", 0.8);
        linkRef.current = linkSel as any;

        const nodeGroup = g.append("g")
          .selectAll<SVGGElement, SimNode>("g")
          .data(allNodes)
          .join("g")
          .attr("cursor", "pointer");
        nodeGroupRef.current = nodeGroup as any;

        nodeGroup.append("circle")
          .attr("r", (d) => getRadius(d))
          .attr("fill", (d) => `url(#grad-${d.type})`)
          .attr("stroke", "#fff")
          .attr("stroke-width", 2)
          .style("filter", "drop-shadow(0 1px 3px rgba(0,0,0,0.15))");

        nodeGroup.filter((d) => d.connections > 4 || d.type === "contributor")
          .append("text")
          .text((d) => {
            const label = d.type === "contributor" ? d.slug.replace("contributor-", "") : d.slug;
            return label.length > 16 ? label.slice(0, 14) + "..." : label;
          })
          .attr("dy", (d) => getRadius(d) + 12)
          .attr("text-anchor", "middle")
          .attr("font-size", 9)
          .attr("font-family", "system-ui, sans-serif")
          .attr("font-weight", "600")
          .attr("fill", "#42526e")
          .attr("pointer-events", "none");

        nodeGroup
          .on("mouseover", function (_event, d) {
            d3.select(this).select("circle").transition().duration(150)
              .attr("r", getRadius(d) * 1.5).attr("stroke-width", 3).attr("stroke", TYPE_COLORS[d.type] || "#8993a4");
            linkSel.transition().duration(150)
              .attr("stroke-opacity", (l: any) => l.source.id === d.id || l.target.id === d.id ? 1 : 0.1)
              .attr("stroke-width", (l: any) => l.source.id === d.id || l.target.id === d.id ? 2.5 : 0.5)
              .attr("stroke", (l: any) => l.source.id === d.id || l.target.id === d.id ? TYPE_COLORS[d.type] || "#8993a4" : "#dfe1e6");
            const connected = new Set<string>([d.id]);
            links.forEach((l: any) => { if (l.source.id === d.id) connected.add(l.target.id); if (l.target.id === d.id) connected.add(l.source.id); });
            nodeGroup.select("circle").transition().duration(150).attr("opacity", (n: any) => connected.has(n.id) ? 1 : 0.2);
          })
          .on("mouseout", function (_event, d) {
            d3.select(this).select("circle").transition().duration(200).attr("r", getRadius(d)).attr("stroke-width", 2).attr("stroke", "#fff");
            linkSel.transition().duration(200).attr("stroke-opacity", 0.6).attr("stroke-width", 0.8).attr("stroke", "#dfe1e6");
            nodeGroup.select("circle").transition().duration(200).attr("opacity", 1);
          })
          .on("click", (event, d) => { event.stopPropagation(); setSelectedNode(d); });

        const drag = d3.drag<SVGGElement, SimNode>()
          .on("start", (event, d) => { if (!event.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
          .on("drag", (event, d) => { d.fx = event.x; d.fy = event.y; })
          .on("end", (event, d) => { if (!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; });
        nodeGroup.call(drag);

        simulation.on("tick", () => {
          linkSel.attr("x1", (d: any) => d.source.x).attr("y1", (d: any) => d.source.y).attr("x2", (d: any) => d.target.x).attr("y2", (d: any) => d.target.y);
          nodeGroup.attr("transform", (d) => `translate(${d.x},${d.y})`);
        });

        svg.on("click", () => setSelectedNode(null));

        setTimeout(() => {
          const bounds = (g.node() as SVGGElement)?.getBBox();
          if (bounds) {
            const scale = Math.min(width / (bounds.width + 100), height / (bounds.height + 100), 1.2);
            const tx = width / 2 - (bounds.x + bounds.width / 2) * scale;
            const ty = height / 2 - (bounds.y + bounds.height / 2) * scale;
            svg.transition().duration(800).call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
          }
        }, 2000);
      })
      .catch(() => setLoading(false));
  }, [repoSlug]);

  function getRadius(d: SimNode): number {
    if (d.type === "contributor") return 16;
    return 5 + Math.min(d.connections * 1.2, 14);
  }

  if (loading) {
    return (
      <div ref={containerRef} className="h-full relative" style={{ background: "linear-gradient(135deg, #fafbfc 0%, #f0f4f8 100%)" }}>
        <svg ref={svgRef} className="w-full h-full" />
        <div className="absolute inset-0 flex items-center justify-center bg-white/80">
          <div className="text-center animate-fadeIn">
            <div className="w-10 h-10 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-medium text-gray-600">Loading Knowledge Graph</p>
            <p className="text-xs text-gray-400 mt-1">Fetching entities and relationships...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full relative" style={{ background: "linear-gradient(135deg, #fafbfc 0%, #f0f4f8 100%)" }}>
      <svg ref={svgRef} className="w-full h-full" />

      {/* Top bar: Search + Filters */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {/* Filter pills */}
        <div className="flex items-center gap-1 bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-lg shadow-lg px-2 py-1.5">
          <button
            onClick={handleShowAll}
            className={`text-[10px] font-semibold px-2.5 py-1 rounded-md transition-all ${
              activeFilters.size === ALL_TYPES.length ? "bg-gray-800 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            All
          </button>
          {ALL_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => handleFilterToggle(type)}
              onDoubleClick={() => handleShowOnlyType(type)}
              className={`flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-md transition-all ${
                activeFilters.has(type) ? "bg-white shadow-sm ring-1 ring-gray-200" : "opacity-40 hover:opacity-70"
              }`}
              title={`Click to toggle, double-click to show only ${type}`}
            >
              <div className="w-2 h-2 rounded-full" style={{ background: TYPE_COLORS[type] }} />
              <span className="capitalize">{type}</span>
              {stats[type] && <span className="text-gray-400 ml-0.5">{stats[type]}</span>}
            </button>
          ))}
        </div>

        {/* Search button */}
        <div className="relative">
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-lg shadow-lg p-2 hover:bg-gray-50 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
          </button>

          {showSearch && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden">
              <div className="p-3 border-b border-gray-100">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search nodes... (e.g. contributor-garry)"
                  className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                  autoFocus
                />
              </div>
              {searchResults.length > 0 && (
                <div className="max-h-60 overflow-y-auto p-1.5">
                  {searchResults.map((node) => (
                    <button
                      key={node.id}
                      onClick={() => handleSelectSearchResult(node)}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-50 text-left transition-colors"
                    >
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: TYPE_COLORS[node.type] }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-medium text-gray-800 truncate font-mono">{node.slug}</p>
                        <p className="text-[9px] text-gray-400 capitalize">{node.type} &bull; {node.connections} connections</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {searchQuery.length >= 2 && searchResults.length === 0 && (
                <div className="p-4 text-center text-[11px] text-gray-400">No nodes found</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Stats overlay */}
      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-xl shadow-lg px-5 py-4">
        <h3 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest mb-2.5">GBrain Knowledge Graph</h3>
        <div className="space-y-1.5 text-[12px]">
          <div className="flex justify-between gap-6">
            <span className="text-gray-500">Visible</span>
            <span className="text-gray-900 font-bold tabular-nums">{graphInfo.nodes.toLocaleString()}</span>
          </div>
          <div className="flex justify-between gap-6">
            <span className="text-gray-500">Relationships</span>
            <span className="text-gray-900 font-bold tabular-nums">{graphInfo.edges.toLocaleString()}</span>
          </div>
          <div className="flex justify-between gap-6">
            <span className="text-gray-500">Total Pages</span>
            <span className="text-gray-900 font-bold tabular-nums">{(stats.Pages || 0).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Legend - bottom left */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-xl shadow-lg px-4 py-3">
        <div className="text-[10px] text-gray-400 leading-loose">
          <span className="font-medium text-gray-500">Controls:</span><br />
          Click node = details &bull; Hover = connections<br />
          Drag = rearrange &bull; Scroll = zoom<br />
          Filter = toggle types &bull; Dbl-click = isolate
        </div>
      </div>

      {/* Selected node panel */}
      {selectedNode && (
        <NodeDetail node={selectedNode} onClose={() => setSelectedNode(null)} repoSlug={repoSlug} />
      )}
    </div>
  );
}
