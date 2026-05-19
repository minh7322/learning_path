const { driver } = require("../config/neo4j");
const {
  GET_ALL_LEARNERS,
  GET_LEARNER_BY_ID,
} = require("../queries/learner.cypher");
const { serializeNode } = require("../utils/neo4jSerialize");

function openSession() {
  return driver.session({
    database: process.env.NEO4J_DATABASE,
  });
}

async function getAllLearners() {
  const session = openSession();

  try {
    const result = await session.run(GET_ALL_LEARNERS);

    return result.records.map((record) => {
      const learner = serializeNode(record.get("l"));

      return {
        id: learner.id,
        name: learner.name,
        level: learner.level,
        goal: learner.goal,
      };
    });
  } finally {
    await session.close();
  }
}

async function getLearnerById(learnerId) {
  const session = openSession();

  try {
    const result = await session.run(GET_LEARNER_BY_ID, { learnerId });

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];
    const learner = serializeNode(record.get("l"));
    const skills = record.get("skills").map(serializeNode);
    const learnedCourses = record.get("learnedCourses").map(serializeNode);

    return {
      id: learner.id,
      name: learner.name,
      level: learner.level,
      goal: learner.goal,
      skills,
      learnedCourses,
    };
  } finally {
    await session.close();
  }
}

module.exports = {
  getAllLearners,
  getLearnerById,
};
