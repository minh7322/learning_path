const GET_COLLABORATIVE_RECOMMENDATIONS = `
MATCH (target:Learner {id: $learnerId})-[:ACHIEVED]->(skill:Skill)
MATCH (similar:Learner)-[:ACHIEVED]->(skill)
WHERE similar.id <> target.id

WITH target, similar, count(skill) AS commonSkills
ORDER BY commonSkills DESC
LIMIT 5

MATCH (similar)-[:HAS_LEARNED]->(course:Course)
WHERE NOT EXISTS {
  MATCH (target)-[:HAS_LEARNED]->(course)
}

RETURN
  course,
  count(DISTINCT similar) AS learnedBySimilarLearners,
  sum(commonSkills) AS similarityScore,
  collect(DISTINCT similar.name) AS similarLearners

ORDER BY similarityScore DESC, learnedBySimilarLearners DESC, course.id ASC
LIMIT 10
`;

module.exports = {
  GET_COLLABORATIVE_RECOMMENDATIONS,
};
