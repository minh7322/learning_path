const express = require("express");
const graphController = require("../controllers/graph.controller");

const router = express.Router();

router.get("/my-learning-graph/:learnerId", graphController.getMyLearningGraph);

module.exports = router;
