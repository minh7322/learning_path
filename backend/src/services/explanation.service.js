const { driver } = require("../config/neo4j");
const {
  GET_RECOMMENDATION_EXPLANATION,
} = require("../queries/explanation.cypher");
const { formatPaths, getNodeLabel } = require("../utils/formatGraph");

function pathNodes(paths) {
  const nodes = [];

  paths.forEach((path) => {
    if (!path?.segments?.length) {
      return;
    }

    if (nodes.length === 0) {
      nodes.push(path.segments[0].start);
    }

    path.segments.forEach((segment) => {
      const lastNode = nodes[nodes.length - 1];

      if (lastNode?.identity?.toString() !== segment.start.identity.toString()) {
        nodes.push(segment.start);
      }

      nodes.push(segment.end);
    });
  });

  return nodes;
}

function buildExplanationText(paths) {
  const labels = pathNodes(paths).map(getNodeLabel);

  if (labels.length === 0) {
    return "Không tìm thấy đường đi giải thích cho khóa học này.";
  }

  return `Bạn có ${labels[0]} → ${labels
    .slice(1)
    .join(
      " → "
    )}. Khóa học này được gợi ý vì nó nằm trên đường đi ngắn nhất giúp bạn tiến tới kỹ năng mục tiêu.`;
}

async function getRecommendationExplanation(learnerId, courseId, targetSkillId) {
  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  try {
    const result = await session.run(GET_RECOMMENDATION_EXPLANATION, {
      learnerId,
      courseId,
      targetSkillId,
    });

    if (result.records.length === 0) {
      return null;
    }

    const paths = result.records[0].get("paths") || [];

    return {
      text: buildExplanationText(paths),
      graph: formatPaths(paths),
    };
  } finally {
    await session.close();
  }
}

module.exports = {
  getRecommendationExplanation,
};
