const GET_ALL_LEARNERS = `
MATCH (l:Learner)
RETURN l
ORDER BY l.id
`;

const GET_LEARNER_BY_ID = `
MATCH (l:Learner {id: $learnerId})
OPTIONAL MATCH (l)-[:ACHIEVED]->(skill:Skill)
OPTIONAL MATCH (l)-[:HAS_LEARNED]->(course:Course)
RETURN
  l,
  [skill IN collect(DISTINCT skill) WHERE skill IS NOT NULL] AS skills,
  [course IN collect(DISTINCT course) WHERE course IS NOT NULL] AS learnedCourses
`;

module.exports = {
  GET_ALL_LEARNERS,
  GET_LEARNER_BY_ID,
};
