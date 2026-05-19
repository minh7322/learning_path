const { driver } = require("../config/neo4j");
const {
  GET_SHORTEST_PATH_RECOMMENDATION,
} = require("../queries/shortestPath.cypher");
const { formatPaths, toNative } = require("../utils/formatGraph");

function formatCourse(courseNode) {
  const course = toNative(courseNode.properties);

  return {
    id: course.id,
    title: course.title,
    level: course.level,
    duration: course.duration,
    provider: course.provider,
  };
}

async function getShortestPathRecommendation(learnerId, targetSkillId) {
  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  try {
    const result = await session.run(GET_SHORTEST_PATH_RECOMMENDATION, {
      learnerId,
      targetSkillId,
    });

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];
    const paths = record.get("paths") || [];
    const recommendedCourses = record.get("recommendedCourses") || [];

    return {
      graph: formatPaths(paths),
      recommendedCourses: recommendedCourses.map(formatCourse),
    };
  } finally {
    await session.close();
  }
}

module.exports = {
  getShortestPathRecommendation,
};
