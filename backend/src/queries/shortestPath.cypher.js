const GET_SHORTEST_PATH_RECOMMENDATION = `
MATCH (learner:Learner {id: $learnerId})
MATCH (targetSkill:Skill {id: $targetSkillId})
MATCH (course:Course)
WHERE NOT EXISTS {
  MATCH (learner)-[:HAS_LEARNED]->(course)
}

MATCH (course)-[:REQUIRES_SKILL]->(requiredSkill:Skill)
WITH learner, targetSkill, course, collect(DISTINCT requiredSkill) AS requiredSkills

MATCH (learner)-[:ACHIEVED]->(achievedSkill:Skill)
WITH
  learner,
  targetSkill,
  course,
  requiredSkills,
  collect(DISTINCT achievedSkill) AS achievedSkills
WHERE all(requiredSkill IN requiredSkills WHERE requiredSkill IN achievedSkills)

MATCH (course)-[:TEACHES_SKILL]->(taughtSkill:Skill)
WHERE NOT taughtSkill IN achievedSkills

OPTIONAL MATCH targetPath = shortestPath(
  (taughtSkill)-[:PREREQUISITE_OF*1..6]->(targetSkill)
)
WITH
  learner,
  targetSkill,
  course,
  requiredSkills,
  taughtSkill,
  targetPath,
  CASE
    WHEN taughtSkill = targetSkill THEN 0
    WHEN targetPath IS NOT NULL THEN length(targetPath)
    ELSE null
  END AS distance
WHERE distance IS NOT NULL

ORDER BY distance ASC, taughtSkill.difficulty ASC, course.duration ASC, course.id ASC
LIMIT 3

UNWIND requiredSkills AS requiredSkill
MATCH coursePath = (requiredSkill)<-[:REQUIRES_SKILL]-(course)-[:TEACHES_SKILL]->(taughtSkill)

WITH
  collect(DISTINCT coursePath) AS coursePaths,
  collect(DISTINCT targetPath) AS targetPaths,
  collect(DISTINCT course) AS recommendedCourses

RETURN
  coursePaths + [path IN targetPaths WHERE path IS NOT NULL] AS paths,
  recommendedCourses
`;

module.exports = {
  GET_SHORTEST_PATH_RECOMMENDATION,
};
