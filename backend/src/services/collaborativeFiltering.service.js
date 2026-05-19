const { driver } = require("../config/neo4j");
const {
  GET_COLLABORATIVE_RECOMMENDATIONS,
} = require("../queries/collaborativeFiltering.cypher");
const { toNative } = require("../utils/formatGraph");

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

async function getCollaborativeRecommendations(learnerId) {
  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  try {
    const result = await session.run(GET_COLLABORATIVE_RECOMMENDATIONS, {
      learnerId,
    });

    return result.records.map((record) => {
      const course = formatCourse(record.get("course"));
      const learnedBySimilarLearners = toNative(
        record.get("learnedBySimilarLearners")
      );
      const similarityScore = toNative(record.get("similarityScore"));
      const similarLearners = record.get("similarLearners");

      return {
        ...course,
        learnedBySimilarLearners,
        similarityScore,
        similarLearners,
        reason: `${learnedBySimilarLearners} hoc vien co ky nang giong ban da hoc khoa nay.`,
      };
    });
  } finally {
    await session.close();
  }
}

module.exports = {
  getCollaborativeRecommendations,
};
