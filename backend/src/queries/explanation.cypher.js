const GET_RECOMMENDATION_EXPLANATION = `
MATCH (learner:Learner {id: $learnerId})
MATCH (course:Course {id: $courseId})
MATCH (targetSkill:Skill {id: $targetSkillId})

MATCH (learner)-[:ACHIEVED]->(requiredSkill:Skill)<-[:REQUIRES_SKILL]-(course)
MATCH (course)-[:TEACHES_SKILL]->(taughtSkill:Skill)

OPTIONAL MATCH targetPath = shortestPath(
  (taughtSkill)-[:PREREQUISITE_OF*1..6]->(targetSkill)
)
WITH
  requiredSkill,
  course,
  taughtSkill,
  targetSkill,
  targetPath,
  CASE
    WHEN taughtSkill = targetSkill THEN 0
    WHEN targetPath IS NOT NULL THEN length(targetPath)
    ELSE null
  END AS distance
WHERE distance IS NOT NULL

MATCH coursePath = (requiredSkill)<-[:REQUIRES_SKILL]-(course)-[:TEACHES_SKILL]->(taughtSkill)

WITH coursePath, targetPath, distance, taughtSkill, requiredSkill
ORDER BY distance ASC, taughtSkill.difficulty ASC, requiredSkill.id ASC
LIMIT 1

RETURN [path IN [coursePath, targetPath] WHERE path IS NOT NULL] AS paths
`;

module.exports = {
  GET_RECOMMENDATION_EXPLANATION,
};
