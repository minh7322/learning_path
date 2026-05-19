const neo4j = require("neo4j-driver");
require("dotenv").config();

const requiredEnv = ["NEO4J_URI", "NEO4J_USERNAME", "NEO4J_PASSWORD"];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const driver = neo4j.driver(
  process.env.NEO4J_URI,
  neo4j.auth.basic(process.env.NEO4J_USERNAME, process.env.NEO4J_PASSWORD)
);

async function verifyConnection() {
  try {
    const serverInfo = await driver.getServerInfo();
    console.log("Connected to Neo4j:", serverInfo.address);
  } catch (error) {
    console.error("Neo4j connection error:", error.message);
  }
}

async function closeDriver() {
  await driver.close();
}

module.exports = {
  driver,
  verifyConnection,
  closeDriver,
};
