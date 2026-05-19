import CytoscapeComponent from "react-cytoscapejs";

function getNodeColor(type) {
  switch (type) {
    case "learner":
      return "#38bdf8"; // sky-400
    case "achievedSkill":
      return "#34d399"; // emerald-400
    case "learnedCourse":
      return "#818cf8"; // indigo-400
    case "recommendedCourse":
      return "#fbbf24"; // amber-400
    case "certificate":
      return "#fb923c"; // orange-400
    case "skill":
      return "#94a3b8"; // slate-400
    default:
      return "#cbd5e1"; // slate-300
  }
}

function convertToElements(graph) {
  if (!graph) {
    return [];
  }

  const nodes = (graph.nodes || []).map((node) => ({
    data: {
      id: node.id,
      label: node.label || node.name || node.title || node.id,
      type: node.type,
    },
  }));

  const edges = (graph.edges || []).map((edge) => ({
    data: {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      ...(edge.isPath ? { isPath: true } : {}),
      ...(edge.isExplanation ? { isExplanation: true } : {}),
    },
  }));

  return [...nodes, ...edges];
}

function EmptyGraph() {
  return (
    <div className="flex h-[520px] items-center justify-center border-t border-white/10 text-sm text-slate-400 bg-white/5">
      Chưa có dữ liệu graph cho lựa chọn hiện tại.
    </div>
  );
}

function LearningGraph({
  graph,
  title = "My Learning Graph - Personalized Path",
}) {
  const elements = convertToElements(graph);
  const nodeCount = graph?.nodes?.length || 0;
  const edgeCount = graph?.edges?.length || 0;

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-6 py-4 bg-white/5">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <i className="fa-solid fa-diagram-project text-sky-400"></i>
          {title}
        </h2>
        <span className="shrink-0 text-sm text-slate-400 font-light bg-zinc-900/50 px-3 py-1 rounded-full border border-white/5">
          {nodeCount} nodes <span className="text-white/30 px-1">•</span> {edgeCount} edges
        </span>
      </div>

      {elements.length === 0 ? (
        <EmptyGraph />
      ) : (
        <div className="bg-[#09090b]/40">
          <CytoscapeComponent
            elements={elements}
            style={{ width: "100%", height: "520px" }}
            layout={{
              name: "cose",
              directed: true,
              padding: 50,
              nodeDimensionsIncludeLabels: true,
              nodeRepulsion: () => 400000,
              idealEdgeLength: () => 100,
              edgeElasticity: () => 100,
              nestingFactor: 5,
              gravity: 250,
              numIter: 1000
            }}
            stylesheet={[
              {
                selector: "node",
                style: {
                  label: "data(label)",
                  "background-color": (element) =>
                    getNodeColor(element.data("type")),
                  color: "#f8fafc",
                  "font-size": 11,
                  "font-family": "Outfit, sans-serif",
                  "font-weight": 500,
                  "text-valign": "center",
                  "text-halign": "center",
                  "text-wrap": "wrap",
                  "text-max-width": 92,
                  width: 64,
                  height: 64,
                  "border-width": 2,
                  "border-color": "#ffffff",
                  "border-opacity": 0.2,
                  "text-outline-width": 2,
                  "text-outline-color": "#000000",
                  "text-outline-opacity": 0.5,
                  "shadow-blur": 15,
                  "shadow-color": (element) => getNodeColor(element.data("type")),
                  "shadow-opacity": 0.4
                },
              },
              {
                selector: "edge",
                style: {
                  label: "data(label)",
                  width: 2,
                  "line-color": "#475569",
                  "target-arrow-color": "#475569",
                  "target-arrow-shape": "triangle",
                  "curve-style": "bezier",
                  "font-size": 10,
                  "font-family": "Outfit, sans-serif",
                  color: "#94a3b8",
                  "text-background-color": "#09090b",
                  "text-background-opacity": 0.8,
                  "text-background-padding": 3,
                  "text-border-color": "#334155",
                  "text-border-width": 1,
                  "text-border-opacity": 0.5
                },
              },
              {
                selector: "edge[isPath]",
                style: {
                  width: 4,
                  "line-color": "#fbbf24", // amber-400
                  "target-arrow-color": "#fbbf24",
                  color: "#fbbf24",
                  "text-border-color": "#fbbf24",
                },
              },
              {
                selector: "edge[isExplanation]",
                style: {
                  width: 5,
                  "line-color": "#fb7185", // rose-400
                  "target-arrow-color": "#fb7185",
                  color: "#fb7185",
                  "text-border-color": "#fb7185",
                },
              },
            ]}
          />
        </div>
      )}
    </section>
  );
}

export default LearningGraph;
