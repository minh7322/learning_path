const { driver } = require("../config/neo4j");
const { GET_MY_LEARNING_GRAPH } = require("../queries/graph.cypher");
const { formatMyLearningGraph } = require("../utils/formatGraph");

async function getMyLearningGraph(learnerId) {
  const session = driver.session({
    database: process.env.NEO4J_DATABASE,
  });

  try {
    const result = await session.run(GET_MY_LEARNING_GRAPH, {
      learnerId,
    });

    if (result.records.length === 0) {
      return null;
    }

    return formatMyLearningGraph(result.records[0]);
  } finally {
    await session.close();
  }
}

module.exports = {
  getMyLearningGraph,
};
