const express = require("express");
const recommendationController = require("../controllers/recommendation.controller");

const router = express.Router();

router.get(
  "/shortest-path",
  recommendationController.getShortestPathRecommendation
);

router.get(
  "/collaborative/:learnerId",
  recommendationController.getCollaborativeRecommendations
);

router.get("/explanation", recommendationController.getRecommendationExplanation);

module.exports = router;
