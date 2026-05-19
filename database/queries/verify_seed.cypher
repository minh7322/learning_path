MATCH (s:Skill)
WITH count(s) AS skills
MATCH (c:Course)
WITH skills, count(c) AS courses
MATCH (cert:Certificate)
WITH skills, courses, count(cert) AS certificates
MATCH (l:Learner)
WITH skills, courses, certificates, count(l) AS learners
MATCH ()-[r1:PREREQUISITE_OF]->()
WITH skills, courses, certificates, learners, count(r1) AS prerequisiteOf
MATCH ()-[r2:REQUIRES_SKILL]->()
WITH skills, courses, certificates, learners, prerequisiteOf, count(r2) AS requiresSkill
MATCH ()-[r3:TEACHES_SKILL]->()
WITH skills, courses, certificates, learners, prerequisiteOf, requiresSkill, count(r3) AS teachesSkill
MATCH ()-[r4:GRANTS_CERTIFICATE]->()
WITH skills, courses, certificates, learners, prerequisiteOf, requiresSkill, teachesSkill, count(r4) AS grantsCertificate
MATCH ()-[r5:ACHIEVED]->()
WITH skills, courses, certificates, learners, prerequisiteOf, requiresSkill, teachesSkill, grantsCertificate, count(r5) AS achieved
MATCH ()-[r6:HAS_LEARNED]->()
WITH skills, courses, certificates, learners, prerequisiteOf, requiresSkill, teachesSkill, grantsCertificate, achieved, count(r6) AS hasLearned
RETURN
  skills,
  courses,
  certificates,
  learners,
  prerequisiteOf,
  requiresSkill,
  teachesSkill,
  grantsCertificate,
  achieved,
  hasLearned;
