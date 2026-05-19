const GET_ALL_COURSES = `
MATCH (course:Course)
RETURN course
ORDER BY course.id
`;

const GET_COURSE_DETAIL = `
MATCH (course:Course {id: $courseId})

OPTIONAL MATCH (course)-[:REQUIRES_SKILL]->(requiredSkill:Skill)
OPTIONAL MATCH (course)-[:TEACHES_SKILL]->(taughtSkill:Skill)
OPTIONAL MATCH (course)-[:GRANTS_CERTIFICATE]->(certificate:Certificate)

RETURN
  course,
  [skill IN collect(DISTINCT requiredSkill) WHERE skill IS NOT NULL] AS requiredSkills,
  [skill IN collect(DISTINCT taughtSkill) WHERE skill IS NOT NULL] AS taughtSkills,
  [cert IN collect(DISTINCT certificate) WHERE cert IS NOT NULL] AS certificates
`;

module.exports = {
  GET_ALL_COURSES,
  GET_COURSE_DETAIL,
};
