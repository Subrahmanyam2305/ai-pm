import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

interface GraphNode {
  slug: string;
  type: string;
}

interface GraphEdge {
  from: string;
  to: string;
  type: string;
}

interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  total_pages?: number;
  total_edges?: number;
}

interface D3Node extends d3.SimulationNodeDatum {
  id: string;
  type: string;
  label: string;
}

interface D3Link extends d3.SimulationLinkDatum<D3Node> {
  type: string;
}

const TYPE_COLORS: Record<string, string> = {
  pr: "#2684ff",
  issue: "#ff5630",
  commit: "#6554c0",
  contributor: "#36b37e",
  doc: "#ff991f",
};

export function GraphView() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredNode, setHoveredNode] = useState<D3Node | null>(null);
  const [stats, setStats] = useState<Record<string, number>>({});

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch("/api/graph/edges").then((r) => r.json()),
      fetch("/api/graph/stats").then((r) => r.json()),
    ]).then(([graph, s]) => {
      setGraphData(graph);
      setStats(s);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!svgRef.current || !graphData || graphData.nodes.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    // Build D3 data structures
    const nodeMap = new Map<string, D3Node>();
    for (const n of graphData.nodes) {
      nodeMap.set(n.slug, {
        id: n.slug,
        type: n.type,
        label: n.slug,
      });
    }

    // Only include edges where both nodes exist
    const validEdges: D3Link[] = graphData.edges
      .filter((e) => nodeMap.has(e.from) && nodeMap.has(e.to))
      .map((e) => ({
        source: e.from,
        target: e.to,
        type: e.type,
      }));

    const nodes = [...nodeMap.values()];

    // Size nodes by connectivity
    const connectivity = new Map<string, number>();
    for (const e of validEdges) {
      const src = typeof e.source === "string" ? e.source : (e.source as D3Node).id;
      const tgt = typeof e.target === "string" ? e.target : (e.target as D3Node).id;
      connectivity.set(src, (connectivity.get(src) || 0) + 1);
      connectivity.set(tgt, (connectivity.get(tgt) || 0) + 1);
    }

    const g = svg.append("g");

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 5])
      .on("zoom", (event) => g.attr("transform", event.transform));
    svg.call(zoom);

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(validEdges).id((d: any) => d.id).distance(60).strength(0.3))
      .force("charge", d3.forceManyBody().strength(-100))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide(15))
      .force("x", d3.forceX(width / 2).strength(0.02))
      .force("y", d3.forceY(height / 2).strength(0.02));

    // Edges
    const link = g.append("g")
      .selectAll("line")
      .data(validEdges)
      .join("line")
      .attr("stroke", "#dfe1e6")
      .attr("stroke-width", 0.8)
      .attr("stroke-opacity", 0.6);

    // Nodes
    const node = g.append("g")
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", (d) => {
        const conn = connectivity.get(d.id) || 0;
        if (d.type === "contributor") return 12;
        return Math.min(4 + conn * 1.5, 16);
      })
      .attr("fill", (d) => TYPE_COLORS[d.type] || "#8993a4")
      .attr("stroke", "white")
      .attr("stroke-width", 1.5)
      .attr("cursor", "pointer")
      .call(d3.drag<any, D3Node>()
        .on("start", (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
      )
      .on("mouseenter", (_, d) => setHoveredNode(d))
      .on("mouseleave", () => setHoveredNode(null));

    // Labels for high-connectivity nodes only
    g.append("g")
      .selectAll("text")
      .data(nodes.filter((n) => (connectivity.get(n.id) || 0) > 3 || n.type === "contributor"))
      .join("text")
      .attr("font-size", "9px")
      .attr("fill", "#42526e")
      .attr("dx", 10)
      .attr("dy", 3)
      .attr("pointer-events", "none")
      .text((d) => {
        if (d.type === "contributor") return d.id.replace("contributor-", "");
        return d.id.length > 20 ? d.id.slice(0, 18) + "…" : d.id;
      });

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);
      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y);
      g.selectAll("text")
        .attr("x", (d: any) => d.x)
        .attr("y", (d: any) => d.y);
    });

    // Zoom to fit after stabilization
    simulation.on("end", () => {
      const bounds = (g.node() as SVGGElement)?.getBBox();
      if (bounds) {
        const pad = 40;
        const scale = Math.min(
          width / (bounds.width + pad * 2),
          height / (bounds.height + pad * 2),
          1.5
        );
        const tx = width / 2 - (bounds.x + bounds.width / 2) * scale;
        const ty = height / 2 - (bounds.y + bounds.height / 2) * scale;
        svg.transition().duration(500).call(
          zoom.transform,
          d3.zoomIdentity.translate(tx, ty).scale(scale)
        );
      }
    });

    return () => { simulation.stop(); };
  }, [graphData]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="text-sm text-gray-500">Loading knowledge graph from GBrain...</div>
          <div className="text-xs text-gray-400 mt-1">887 links across 1,273 pages</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full relative bg-white">
      <svg ref={svgRef} className="w-full h-full" />

      {/* Stats bar */}
      <div className="absolute top-3 left-3 bg-white border border-gray-200 rounded shadow-sm px-3 py-2">
        <div className="text-[11px] font-semibold uppercase text-gray-400 mb-1.5">GBrain Knowledge Graph</div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[12px]">
          <span className="text-gray-500">Pages</span>
          <span className="text-gray-800 font-medium">{stats.Pages || graphData?.nodes.length || 0}</span>
          <span className="text-gray-500">Links</span>
          <span className="text-gray-800 font-medium">{stats.Links || graphData?.edges.length || 0}</span>
          <span className="text-gray-500">Embedded</span>
          <span className="text-gray-800 font-medium">{stats.Embedded || "—"}</span>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute top-3 right-3 bg-white border border-gray-200 rounded shadow-sm px-3 py-2">
        <div className="text-[11px] font-semibold uppercase text-gray-400 mb-1.5">Node Types</div>
        <div className="space-y-1">
          {Object.entries(TYPE_COLORS).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              <span className="text-[11px] text-gray-600 capitalize">{type}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 mt-2 pt-1.5 text-[10px] text-gray-400">
          Size = # connections<br />
          Drag to move • Scroll to zoom
        </div>
      </div>

      {/* Hover tooltip */}
      {hoveredNode && graphData && (
        <div className="absolute bottom-3 left-3 bg-white border border-gray-200 rounded shadow-sm px-3 py-2 max-w-sm">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: TYPE_COLORS[hoveredNode.type] || "#8993a4" }} />
            <span className="text-[10px] uppercase font-semibold text-gray-400">{hoveredNode.type}</span>
          </div>
          <p className="text-[12px] text-gray-800 mt-0.5 font-mono">{hoveredNode.id}</p>
          <p className="text-[11px] text-gray-500">
            {graphData.edges.filter((e) => e.from === hoveredNode.id || e.to === hoveredNode.id).length} connections
          </p>
        </div>
      )}
    </div>
  );
}
