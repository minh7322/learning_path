const { driver } = require("../config/neo4j");
const { GET_ALL_COURSES, GET_COURSE_DETAIL } = require("../queries/course.cypher");
const { serializeNode } = require("../utils/neo4jSerialize");

function formatCourse(courseNode) {
  const course = serializeNode(courseNode);

  return {
    id: course.id,
    title: course.title,
    level: course.level,
    duration: course.duration,
    provider: course.provider,
  };
}

function formatSkill(skillNode) {
  const skill = serializeNode(skillNode);

  return {
    id: skill.id,
    name: skill.name,
    domain: skill.domain,
    difficulty: skill.difficulty,
  };
}

function formatCertificate(certificateNode) {
  const certificate = serializeNode(certificateNode);

  return {
    id: certificate.id,
    name: certificate.name,
    level: certificate.level,
  };
}

function openSession() {
  return driver.session({
    database: process.env.NEO4J_DATABASE,
  });
}

async function getAllCourses() {
  const session = openSession();

  try {
    const result = await session.run(GET_ALL_COURSES);
    return result.records.map((record) => formatCourse(record.get("course")));
  } finally {
    await session.close();
  }
}

async function getCourseDetail(courseId) {
  const session = openSession();

  try {
    const result = await session.run(GET_COURSE_DETAIL, {
      courseId,
    });

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];

    return {
      ...formatCourse(record.get("course")),
      requiredSkills: record.get("requiredSkills").map(formatSkill),
      taughtSkills: record.get("taughtSkills").map(formatSkill),
      certificates: record.get("certificates").map(formatCertificate),
    };
  } finally {
    await session.close();
  }
}

module.exports = {
  getAllCourses,
  getCourseDetail,
};
