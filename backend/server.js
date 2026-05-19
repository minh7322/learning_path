require("dotenv").config();

const app = require("./src/app");
const { verifyConnection, closeDriver } = require("./src/config/neo4j");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  await verifyConnection();
});

async function shutdown() {
  console.log("Shutting down server...");
  server.close(async () => {
    await closeDriver();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
