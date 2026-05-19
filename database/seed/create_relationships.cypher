// =======================
// Skill prerequisite graph
// =======================

UNWIND [
  ["S001", "S002"],
  ["S001", "S004"],
  ["S003", "S004"],
  ["S004", "S005"],
  ["S006", "S007"],
  ["S004", "S007"],
  ["S007", "S008"],
  ["S007", "S009"],
  ["S009", "S010"],
  ["S016", "S017"],
  ["S017", "S018"],
  ["S018", "S019"]
] AS pair
MATCH (from:Skill {id: pair[0]})
MATCH (to:Skill {id: pair[1]})
MERGE (from)-[:PREREQUISITE_OF]->(to)
WITH count(*) AS prerequisiteOf

// =======================
// Course requires skills
// =======================

UNWIND [
  ["C001", "S001"],
  ["C002", "S001"],
  ["C002", "S003"],
  ["C003", "S004"],
  ["C003", "S006"],
  ["C004", "S011"],
  ["C004", "S012"],
  ["C005", "S016"],
  ["C005", "S017"],
  ["C006", "S003"],
  ["C006", "S020"],
  ["C007", "S007"],
  ["C007", "S009"],
  ["C008", "S014"],
  ["C008", "S015"]
] AS pair
MATCH (course:Course {id: pair[0]})
MATCH (skill:Skill {id: pair[1]})
MERGE (course)-[:REQUIRES_SKILL]->(skill)
WITH prerequisiteOf, count(*) AS requiresSkill

// =======================
// Course teaches skills
// =======================

UNWIND [
  ["C001", "S001"],
  ["C001", "S002"],
  ["C002", "S004"],
  ["C002", "S005"],
  ["C002", "S020"],
  ["C003", "S007"],
  ["C003", "S008"],
  ["C004", "S013"],
  ["C004", "S014"],
  ["C004", "S015"],
  ["C005", "S018"],
  ["C005", "S019"],
  ["C006", "S004"],
  ["C006", "S005"],
  ["C007", "S010"],
  ["C007", "S019"],
  ["C008", "S016"]
] AS pair
MATCH (course:Course {id: pair[0]})
MATCH (skill:Skill {id: pair[1]})
MERGE (course)-[:TEACHES_SKILL]->(skill)
WITH prerequisiteOf, requiresSkill, count(*) AS teachesSkill

// =======================
// Course grants certificate
// =======================

UNWIND [
  ["C001", "CERT001"],
  ["C002", "CERT002"],
  ["C003", "CERT003"],
  ["C004", "CERT004"],
  ["C005", "CERT005"]
] AS pair
MATCH (course:Course {id: pair[0]})
MATCH (certificate:Certificate {id: pair[1]})
MERGE (course)-[:GRANTS_CERTIFICATE]->(certificate)
WITH prerequisiteOf, requiresSkill, teachesSkill, count(*) AS grantsCertificate

// =======================
// Learner achieved skills
// =======================

UNWIND [
  ["L001", "S001"],
  ["L001", "S003"],
  ["L002", "S001"],
  ["L002", "S003"],
  ["L002", "S004"],
  ["L003", "S001"],
  ["L003", "S003"],
  ["L003", "S004"],
  ["L003", "S006"],
  ["L003", "S007"],
  ["L004", "S011"],
  ["L004", "S012"],
  ["L005", "S001"],
  ["L005", "S003"],
  ["L005", "S004"],
  ["L005", "S005"],
  ["L005", "S006"],
  ["L005", "S007"],
  ["L005", "S008"],
  ["L006", "S003"],
  ["L006", "S020"],
  ["L007", "S011"],
  ["L007", "S012"],
  ["L007", "S014"],
  ["L007", "S015"],
  ["L008", "S003"],
  ["L008", "S004"],
  ["L008", "S005"],
  ["L009", "S001"],
  ["L009", "S002"],
  ["L009", "S007"],
  ["L009", "S016"],
  ["L010", "S011"],
  ["L010", "S012"],
  ["L010", "S013"]
] AS pair
MATCH (learner:Learner {id: pair[0]})
MATCH (skill:Skill {id: pair[1]})
MERGE (learner)-[:ACHIEVED]->(skill)
WITH prerequisiteOf, requiresSkill, teachesSkill, grantsCertificate, count(*) AS achieved

// =======================
// Learner has learned courses
// =======================

UNWIND [
  ["L002", "C001"],
  ["L003", "C001"],
  ["L003", "C002"],
  ["L005", "C001"],
  ["L005", "C002"],
  ["L005", "C003"],
  ["L006", "C006"],
  ["L007", "C004"],
  ["L007", "C008"],
  ["L008", "C002"],
  ["L008", "C006"],
  ["L009", "C001"],
  ["L009", "C003"],
  ["L009", "C005"],
  ["L009", "C007"],
  ["L010", "C004"]
] AS pair
MATCH (learner:Learner {id: pair[0]})
MATCH (course:Course {id: pair[1]})
MERGE (learner)-[:HAS_LEARNED]->(course)
WITH prerequisiteOf, requiresSkill, teachesSkill, grantsCertificate, achieved, count(*) AS hasLearned

RETURN
  prerequisiteOf,
  requiresSkill,
  teachesSkill,
  grantsCertificate,
  achieved,
  hasLearned;
