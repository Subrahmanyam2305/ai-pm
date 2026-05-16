import { useEffect, useRef, useState } from "react";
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

function NodeDetail({ node, onClose }: { node: SimNode; onClose: () => void }) {
  const [backlinks, setBacklinks] = useState<{ from_slug: string; link_type: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/graph/backlinks/${node.slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setBacklinks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [node.slug]);

  const color = TYPE_COLORS[node.type] || "#8993a4";

  return (
    <div className="absolute top-4 right-4 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden z-20 animate-slideIn">
      <div className="px-4 py-3 flex items-center justify-between" style={{ background: `${color}10`, borderBottom: `2px solid ${color}30` }}>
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
      <div className="p-4">
        <h3 className="text-[13px] font-bold text-gray-900 font-mono mb-1 break-all leading-snug">{node.slug}</h3>
        <p className="text-[11px] text-gray-400 mb-4">{node.connections} connections in knowledge graph</p>

        {loading ? (
          <div className="flex items-center gap-2 text-[12px] text-gray-400">
            <span className="w-3 h-3 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
            Loading backlinks...
          </div>
        ) : backlinks.length > 0 ? (
          <div>
            <h4 className="text-[10px] font-bold uppercase text-gray-400 mb-2 tracking-widest">
              Referenced by ({backlinks.length})
            </h4>
            <div className="max-h-52 overflow-y-auto space-y-0.5">
              {backlinks.map((bl, i) => {
                const blType = bl.from_slug.split("-")[0];
                const blColor = TYPE_COLORS[blType] || "#8993a4";
                return (
                  <div key={i} className="flex items-center gap-2 text-[11px] py-1.5 px-2 rounded-md hover:bg-gray-50 transition-colors">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: blColor }} />
                    <span className="text-gray-700 truncate font-mono">{bl.from_slug}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="text-[12px] text-gray-400">No backlinks found</p>
        )}
      </div>
    </div>
  );
}

export function Graph3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState<SimNode | null>(null);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [graphInfo, setGraphInfo] = useState({ nodes: 0, edges: 0 });

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    if (!svg.node() || !containerRef.current) return;

    Promise.all([
      fetch("/api/graph/edges").then((r) => r.json()),
      fetch("/api/graph/stats").then((r) => r.json()),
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
          .map((n) => ({
            id: n.slug,
            slug: n.slug,
            type: n.type,
            connections: connectivity.get(n.slug) || 0,
          }))
          .filter((n) => n.connections > 0)
          .sort((a, b) => b.connections - a.connections)
          .slice(0, 200);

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

        // Gradient defs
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

        // Links
        const link = g.append("g")
          .selectAll("line")
          .data(links)
          .join("line")
          .attr("stroke", "#dfe1e6")
          .attr("stroke-opacity", 0.6)
          .attr("stroke-width", 0.8);

        // Node groups
        const nodeGroup = g.append("g")
          .selectAll<SVGGElement, SimNode>("g")
          .data(allNodes)
          .join("g")
          .attr("cursor", "pointer");

        // Node circles with glow
        nodeGroup.append("circle")
          .attr("r", (d) => getRadius(d))
          .attr("fill", (d) => `url(#grad-${d.type})`)
          .attr("stroke", "#fff")
          .attr("stroke-width", 2)
          .style("filter", "drop-shadow(0 1px 3px rgba(0,0,0,0.15))");

        // Labels for important nodes
        nodeGroup
          .filter((d) => d.connections > 4 || d.type === "contributor")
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

        // Interactions
        nodeGroup
          .on("mouseover", function (event, d) {
            d3.select(this).select("circle")
              .transition().duration(150)
              .attr("r", getRadius(d) * 1.5)
              .attr("stroke-width", 3)
              .attr("stroke", TYPE_COLORS[d.type] || "#8993a4");

            link
              .transition().duration(150)
              .attr("stroke-opacity", (l: any) =>
                l.source.id === d.id || l.target.id === d.id ? 1 : 0.1
              )
              .attr("stroke-width", (l: any) =>
                l.source.id === d.id || l.target.id === d.id ? 2.5 : 0.5
              )
              .attr("stroke", (l: any) =>
                l.source.id === d.id || l.target.id === d.id
                  ? TYPE_COLORS[d.type] || "#8993a4"
                  : "#dfe1e6"
              );

            // Dim unconnected nodes
            const connected = new Set<string>();
            connected.add(d.id);
            links.forEach((l: any) => {
              if (l.source.id === d.id) connected.add(l.target.id);
              if (l.target.id === d.id) connected.add(l.source.id);
            });
            nodeGroup.select("circle")
              .transition().duration(150)
              .attr("opacity", (n: any) => connected.has(n.id) ? 1 : 0.2);
          })
          .on("mouseout", function (event, d) {
            d3.select(this).select("circle")
              .transition().duration(200)
              .attr("r", getRadius(d))
              .attr("stroke-width", 2)
              .attr("stroke", "#fff");

            link
              .transition().duration(200)
              .attr("stroke-opacity", 0.6)
              .attr("stroke-width", 0.8)
              .attr("stroke", "#dfe1e6");

            nodeGroup.select("circle")
              .transition().duration(200)
              .attr("opacity", 1);
          })
          .on("click", (event, d) => {
            event.stopPropagation();
            setSelectedNode(d);
          });

        // Drag
        const drag = d3.drag<SVGGElement, SimNode>()
          .on("start", (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x; d.fy = d.y;
          })
          .on("drag", (event, d) => { d.fx = event.x; d.fy = event.y; })
          .on("end", (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null; d.fy = null;
          });
        nodeGroup.call(drag);

        // Tick
        simulation.on("tick", () => {
          link
            .attr("x1", (d: any) => d.source.x)
            .attr("y1", (d: any) => d.source.y)
            .attr("x2", (d: any) => d.target.x)
            .attr("y2", (d: any) => d.target.y);
          nodeGroup.attr("transform", (d) => `translate(${d.x},${d.y})`);
        });

        // Deselect on background click
        svg.on("click", () => setSelectedNode(null));

        // Initial fit
        setTimeout(() => {
          const bounds = (g.node() as SVGGElement)?.getBBox();
          if (bounds) {
            const scale = Math.min(
              width / (bounds.width + 100),
              height / (bounds.height + 100),
              1.2
            );
            const tx = width / 2 - (bounds.x + bounds.width / 2) * scale;
            const ty = height / 2 - (bounds.y + bounds.height / 2) * scale;
            svg.transition().duration(800).call(
              zoom.transform,
              d3.zoomIdentity.translate(tx, ty).scale(scale)
            );
          }
        }, 2000);
      })
      .catch(() => setLoading(false));
  }, []);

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

      {/* Stats overlay */}
      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-xl shadow-lg px-5 py-4">
        <h3 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest mb-2.5">GBrain Knowledge Graph</h3>
        <div className="space-y-1.5 text-[12px]">
          <div className="flex justify-between gap-6">
            <span className="text-gray-500">Entities</span>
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

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-xl shadow-lg px-5 py-4">
        <h3 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest mb-2.5">Node Types</h3>
        <div className="space-y-2">
          {Object.entries(TYPE_COLORS).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2.5">
              <div className="w-3 h-3 rounded-full shadow-sm" style={{ background: color }} />
              <span className="text-[11px] text-gray-600 capitalize font-medium">{type}</span>
              {stats[type] && <span className="text-[10px] text-gray-400 ml-auto tabular-nums">{stats[type]}</span>}
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 mt-3 pt-3 text-[10px] text-gray-400 leading-loose">
          <span className="font-medium text-gray-500">Interactions:</span><br />
          Click node = view backlinks<br />
          Hover = highlight connections<br />
          Drag nodes to rearrange<br />
          Scroll = zoom &bull; Drag background = pan
        </div>
      </div>

      {/* Selected node panel */}
      {selectedNode && (
        <NodeDetail node={selectedNode} onClose={() => setSelectedNode(null)} />
      )}
    </div>
  );
}
