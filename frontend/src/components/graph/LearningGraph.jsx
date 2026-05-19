import { useMemo } from "react";
import CytoscapeComponent from "react-cytoscapejs";

const GRAPH_HEIGHT = 640;

const graphContainerStyle = {
  width: "100%",
  height: `${GRAPH_HEIGHT}px`,
};

const layoutOptions = {
  name: "cose",
  animate: false,
  fit: true,
  padding: 96,
  randomize: false,
  nodeDimensionsIncludeLabels: true,
  componentSpacing: 150,
  nodeOverlap: 28,
  nodeRepulsion: () => 1200000,
  idealEdgeLength: () => 170,
  edgeElasticity: () => 70,
  nestingFactor: 8,
  gravity: 80,
  numIter: 2500,
  initialTemp: 1200,
  coolingFactor: 0.95,
  minTemp: 1,
};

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

function getInitialPosition(index, total) {
  const radius = Math.max(220, total * 28);
  const angle = (index / Math.max(total, 1)) * Math.PI * 2;

  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
  };
}

function convertToElements(graph) {
  if (!graph) {
    return [];
  }

  const graphNodes = [...(graph.nodes || [])].sort((firstNode, secondNode) =>
    String(firstNode.id).localeCompare(String(secondNode.id))
  );
  const graphEdges = [...(graph.edges || [])].sort((firstEdge, secondEdge) =>
    String(firstEdge.id).localeCompare(String(secondEdge.id))
  );

  const nodes = graphNodes.map((node, index) => ({
    data: {
      id: node.id,
      label: node.label || node.name || node.title || node.id,
      type: node.type,
    },
    position: getInitialPosition(index, graphNodes.length),
  }));

  const edges = graphEdges.map((edge) => ({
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

function configureGraphInstance(cy) {
  if (cy.scratch("_learningGraphConfigured")) {
    return;
  }

  cy.scratch("_learningGraphConfigured", true);
  cy.minZoom(0.35);
  cy.maxZoom(1.8);

  cy.on("layoutstop", () => {
    cy.fit(cy.elements(), 88);
  });
}

const graphStylesheet = [
  {
    selector: "node",
    style: {
      label: "data(label)",
      "background-color": (element) => getNodeColor(element.data("type")),
      color: "#f8fafc",
      "font-size": 10,
      "font-family": "Outfit, sans-serif",
      "font-weight": 600,
      "text-valign": "center",
      "text-halign": "center",
      "text-margin-y": 0,
      "text-wrap": "wrap",
      "text-max-width": 76,
      width: 76,
      height: 76,
      "border-width": 2,
      "border-color": "#ffffff",
      "border-opacity": 0.24,
      "text-outline-width": 2,
      "text-outline-color": "#000000",
      "text-outline-opacity": 0.65,
      "shadow-blur": 15,
      "shadow-color": (element) => getNodeColor(element.data("type")),
      "shadow-opacity": 0.42,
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
      "text-background-opacity": 0.82,
      "text-background-padding": 3,
      "text-border-color": "#334155",
      "text-border-width": 1,
      "text-border-opacity": 0.5,
    },
  },
  {
    selector: "edge[isPath]",
    style: {
      width: 4,
      "line-color": "#fbbf24",
      "target-arrow-color": "#fbbf24",
      color: "#fbbf24",
      "text-border-color": "#fbbf24",
    },
  },
  {
    selector: "edge[isExplanation]",
    style: {
      width: 5,
      "line-color": "#fb7185",
      "target-arrow-color": "#fb7185",
      color: "#fb7185",
      "text-border-color": "#fb7185",
    },
  },
];

function EmptyGraph() {
  return (
    <div className="flex h-[640px] items-center justify-center border-t border-white/10 bg-white/5 text-sm text-slate-400">
      Chưa có dữ liệu graph cho lựa chọn hiện tại.
    </div>
  );
}

function LearningGraph({
  graph,
  title = "My Learning Graph - Personalized Path",
}) {
  const elements = useMemo(() => convertToElements(graph), [graph]);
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
            style={graphContainerStyle}
            layout={layoutOptions}
            stylesheet={graphStylesheet}
            wheelSensitivity={0.25}
            cy={configureGraphInstance}
          />
        </div>
      )}
    </section>
  );
}

export default LearningGraph;
