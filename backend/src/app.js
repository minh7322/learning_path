const express = require("express");
const cors = require("cors");

const learnerRoutes = require("./routes/learner.routes");
const courseRoutes = require("./routes/course.routes");
const graphRoutes = require("./routes/graph.routes");
const recommendationRoutes = require("./routes/recommendation.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Learning Path Recommender API is running",
  });
});

app.use("/api/learners", learnerRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/graph", graphRoutes);
app.use("/api/recommendations", recommendationRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

module.exports = app;
