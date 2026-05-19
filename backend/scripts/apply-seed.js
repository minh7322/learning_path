const fs = require("fs");
const path = require("path");
const neo4j = require("neo4j-driver");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const projectRoot = path.resolve(__dirname, "../..");
const seedDir = path.join(projectRoot, "database/seed");

const requiredEnv = [
  "NEO4J_URI",
  "NEO4J_USERNAME",
  "NEO4J_PASSWORD",
  "NEO4J_DATABASE",
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

async function main() {
  const driver = neo4j.driver(
    process.env.NEO4J_URI,
    neo4j.auth.basic(process.env.NEO4J_USERNAME, process.env.NEO4J_PASSWORD)
  );

  const session = driver.session({ database: process.env.NEO4J_DATABASE });

  try {
    // We only need to run create_courses.cypher and create_relationships.cypher
    // because create_learners, create_skills, create_certificates were already populated initially 
    // (and we didn't add new learners/skills/certificates).
    const filesToRun = [
      "create_courses.cypher",
      "create_relationships.cypher"
    ];

    for (const filename of filesToRun) {
      console.log(`Applying ${filename}...`);
      const cypher = fs.readFileSync(path.join(seedDir, filename), "utf8");
      await session.run(cypher);
      console.log(`${filename} executed successfully.`);
    }

    console.log("Database seeded successfully.");
  } catch (error) {
    console.error("Error applying seed data:", error);
  } finally {
    await session.close();
    await driver.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
