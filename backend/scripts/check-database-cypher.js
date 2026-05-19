const fs = require("fs");
const path = require("path");
const neo4j = require("neo4j-driver");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const projectRoot = path.resolve(__dirname, "../..");
const verifyFile = path.join(projectRoot, "database/queries/verify_seed.cypher");
const relationshipsFile = path.join(
  projectRoot,
  "database/seed/create_relationships.cypher"
);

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

function toNative(value) {
  if (neo4j.isInt(value)) {
    return value.toNumber();
  }

  if (Array.isArray(value)) {
    return value.map(toNative);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        toNative(nestedValue),
      ])
    );
  }

  return value;
}

async function main() {
  const shouldApplyRelationships = process.argv.includes("--apply-relationships");
  const driver = neo4j.driver(
    process.env.NEO4J_URI,
    neo4j.auth.basic(process.env.NEO4J_USERNAME, process.env.NEO4J_PASSWORD)
  );

  const session = driver.session({ database: process.env.NEO4J_DATABASE });

  try {
    const relationshipsCypher = fs.readFileSync(relationshipsFile, "utf8");
    await session.run(`EXPLAIN\n${relationshipsCypher}`);
    console.log("create_relationships.cypher: syntax OK");

    if (shouldApplyRelationships) {
      await session.run(relationshipsCypher);
      console.log("create_relationships.cypher: execution OK");
    }

    const verifyCypher = fs.readFileSync(verifyFile, "utf8");
    const result = await session.run(verifyCypher);
    const row = result.records[0].toObject();
    console.log("verify_seed.cypher:", JSON.stringify(toNative(row), null, 2));
  } finally {
    await session.close();
    await driver.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
