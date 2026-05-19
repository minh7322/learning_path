const neo4j = require("neo4j-driver");

function toNative(value) {
  if (neo4j.isInt(value)) {
    return value.toNumber();
  }

  if (Array.isArray(value)) {
    return value.map(toNative);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        toNative(nestedValue),
      ])
    );
  }

  return value;
}

function getNodeId(node) {
  return node?.properties?.id || node?.identity?.toString();
}

function getNodeLabel(node) {
  return node?.properties?.name || node?.properties?.title || getNodeId(node);
}

function getNodeType(node) {
  const labels = node?.labels || [];

  if (labels.includes("Learner")) return "learner";
  if (labels.includes("Skill")) return "skill";
  if (labels.includes("Course")) return "course";
  if (labels.includes("Certificate")) return "certificate";

  return "unknown";
}

function addNode(nodeMap, node, extra = {}) {
  const id = getNodeId(node);

  if (!id || nodeMap.has(id)) {
    return;
  }

  nodeMap.set(id, {
    id,
    label: getNodeLabel(node),
    type: getNodeType(node),
    ...toNative(node.properties),
    ...extra,
  });
}

function addRelationship(edgeMap, relationship, source, target) {
  if (!relationship || !source || !target) {
    return;
  }

  const sourceId = getNodeId(source);
  const targetId = getNodeId(target);
  const edgeId = relationship.identity?.toString
    ? relationship.identity.toString()
    : `${sourceId}-${relationship.type}-${targetId}`;

  if (edgeMap.has(edgeId)) {
    return;
  }

  edgeMap.set(edgeId, {
    id: edgeId,
    source: sourceId,
    target: targetId,
    label: relationship.type,
  });
}

function addPath(nodeMap, edgeMap, path, nodeExtras = {}) {
  if (!path) {
    return;
  }

  if (!path.segments || path.segments.length === 0) {
    addNode(nodeMap, path.start, nodeExtras[getNodeId(path.start)] || {});
    return;
  }

  path.segments.forEach((segment) => {
    const startExtra = nodeExtras[getNodeId(segment.start)] || {};
    const endExtra = nodeExtras[getNodeId(segment.end)] || {};

    addNode(nodeMap, segment.start, startExtra);
    addNode(nodeMap, segment.end, endExtra);
    addRelationship(edgeMap, segment.relationship, segment.start, segment.end);
  });
}

function formatPaths(paths = [], nodeExtras = {}) {
  const nodeMap = new Map();
  const edgeMap = new Map();

  paths.forEach((path) => addPath(nodeMap, edgeMap, path, nodeExtras));

  return {
    nodes: Array.from(nodeMap.values()),
    edges: Array.from(edgeMap.values()),
  };
}

function formatMyLearningGraph(record) {
  const learner = record.get("learner");
  const achievedPaths = record.get("achievedPaths") || [];
  const learnedPaths = record.get("learnedPaths") || [];
  const teachPaths = record.get("teachPaths") || [];

  const nodeExtras = {
    [getNodeId(learner)]: {
      type: "learner",
      status: "center",
    },
  };

  achievedPaths.forEach((path) => {
    if (path?.end) {
      nodeExtras[getNodeId(path.end)] = {
        type: "achievedSkill",
        status: "achieved",
      };
    }
  });

  learnedPaths.forEach((path) => {
    if (path?.end) {
      nodeExtras[getNodeId(path.end)] = {
        type: "learnedCourse",
        status: "learned",
      };
    }
  });

  teachPaths.forEach((path) => {
    if (path?.end && !nodeExtras[getNodeId(path.end)]) {
      nodeExtras[getNodeId(path.end)] = {
        type: "skill",
        status: "taught",
      };
    }
  });

  const graph = formatPaths(
    [...achievedPaths, ...learnedPaths, ...teachPaths],
    nodeExtras
  );

  if (!graph.nodes.some((node) => node.id === getNodeId(learner))) {
    graph.nodes.unshift({
      id: getNodeId(learner),
      label: getNodeLabel(learner),
      type: "learner",
      status: "center",
      ...toNative(learner.properties),
    });
  }

  return graph;
}

function formatPath(path) {
  return formatPaths(path ? [path] : []);
}

module.exports = {
  formatMyLearningGraph,
  formatPath,
  formatPaths,
  getNodeLabel,
  toNative,
};
