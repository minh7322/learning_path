const GET_MY_LEARNING_GRAPH = `
MATCH (learner:Learner {id: $learnerId})

OPTIONAL MATCH achievedPath = (learner)-[:ACHIEVED]->(:Skill)
OPTIONAL MATCH learnedPath = (learner)-[:HAS_LEARNED]->(:Course)
OPTIONAL MATCH teachPath = (learner)-[:HAS_LEARNED]->(:Course)-[:TEACHES_SKILL]->(:Skill)

RETURN
  learner,
  [path IN collect(DISTINCT achievedPath) WHERE path IS NOT NULL] AS achievedPaths,
  [path IN collect(DISTINCT learnedPath) WHERE path IS NOT NULL] AS learnedPaths,
  [path IN collect(DISTINCT teachPath) WHERE path IS NOT NULL] AS teachPaths
`;

module.exports = {
  GET_MY_LEARNING_GRAPH,
};
