# Database Design

## 1. Overview

The project uses Neo4j AuraDB to build a personalized learning path
recommendation system.

Graph database is suitable for this project because learning data has many
relationships between learners, skills, courses, and certificates.

## 2. Node Labels

### Learner

Represents a learner.

Properties:

- `id`
- `name`
- `level`
- `goal`

### Skill

Represents a learning skill.

Properties:

- `id`
- `name`
- `domain`
- `difficulty`

### Course

Represents a course.

Properties:

- `id`
- `title`
- `level`
- `duration`
- `provider`

### Certificate

Represents a certificate.

Properties:

- `id`
- `name`
- `level`

## 3. Relationships

### ACHIEVED

```cypher
(:Learner)-[:ACHIEVED]->(:Skill)
```

A learner has already achieved a skill.

### HAS_LEARNED

```cypher
(:Learner)-[:HAS_LEARNED]->(:Course)
```

A learner has completed a course.

### REQUIRES_SKILL

```cypher
(:Course)-[:REQUIRES_SKILL]->(:Skill)
```

A course requires an input skill.

### TEACHES_SKILL

```cypher
(:Course)-[:TEACHES_SKILL]->(:Skill)
```

A course teaches a skill.

### GRANTS_CERTIFICATE

```cypher
(:Course)-[:GRANTS_CERTIFICATE]->(:Certificate)
```

A course grants a certificate.

### PREREQUISITE_OF

```cypher
(:Skill)-[:PREREQUISITE_OF]->(:Skill)
```

A skill is a prerequisite for another skill.

## 4. Constraints

```cypher
CREATE CONSTRAINT learner_id IF NOT EXISTS
FOR (l:Learner)
REQUIRE l.id IS UNIQUE;

CREATE CONSTRAINT skill_id IF NOT EXISTS
FOR (s:Skill)
REQUIRE s.id IS UNIQUE;

CREATE CONSTRAINT course_id IF NOT EXISTS
FOR (c:Course)
REQUIRE c.id IS UNIQUE;

CREATE CONSTRAINT certificate_id IF NOT EXISTS
FOR (cert:Certificate)
REQUIRE cert.id IS UNIQUE;
```

## 5. Seed Summary

```txt
Learners: 10
Skills: 20
Courses: 5
Certificates: 5
```

Expected relationship counts:

```txt
PREREQUISITE_OF: 12
REQUIRES_SKILL: 9
TEACHES_SKILL: 12
GRANTS_CERTIFICATE: 5
ACHIEVED: 19
HAS_LEARNED: 6
```

## 6. Shortest Path Logic

The system finds a path from the learner's achieved skills to a target skill
through courses and prerequisite relationships.

Example:

```cypher
MATCH (learner:Learner {id: $learnerId})-[:ACHIEVED]->(startSkill:Skill)
MATCH (targetSkill:Skill {id: $targetSkillId})
MATCH path = shortestPath(
  (startSkill)-[:PREREQUISITE_OF*1..6]->(targetSkill)
)
RETURN path
LIMIT 1;
```

The implemented recommendation query is course-oriented: it finds courses that
the learner has not learned yet, checks whether prerequisites are satisfied, and
connects taught skills toward the target skill.

## 7. Collaborative Filtering Logic

The system finds learners with many shared achieved skills, then recommends
courses those similar learners have studied but the target learner has not.

```cypher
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
  sum(commonSkills) AS similarityScore
ORDER BY similarityScore DESC;
```

## 8. Why Neo4j?

Neo4j is suitable because:

- It naturally represents highly connected data.
- It supports graph traversal and path queries directly with Cypher.
- It makes recommendation explanations easier to show.
- It fits learning path and recommendation system problems.
