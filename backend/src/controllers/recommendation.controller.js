const shortestPathService = require("../services/shortestPath.service");
const collaborativeFilteringService = require("../services/collaborativeFiltering.service");
const explanationService = require("../services/explanation.service");

async function getShortestPathRecommendation(req, res) {
  try {
    const { learnerId, targetSkillId } = req.query;

    if (!learnerId || !targetSkillId) {
      return res.status(400).json({
        success: false,
        message: "learnerId and targetSkillId are required",
      });
    }

    const recommendation =
      await shortestPathService.getShortestPathRecommendation(
        learnerId,
        targetSkillId
      );

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: "No learning path found",
      });
    }

    return res.json({
      success: true,
      data: recommendation,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to get shortest path recommendation",
      error: error.message,
    });
  }
}

async function getCollaborativeRecommendations(req, res) {
  try {
    const { learnerId } = req.params;
    const recommendations =
      await collaborativeFilteringService.getCollaborativeRecommendations(
        learnerId
      );

    return res.json({
      success: true,
      data: recommendations,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to get collaborative recommendations",
      error: error.message,
    });
  }
}

async function getRecommendationExplanation(req, res) {
  try {
    const { learnerId, courseId, targetSkillId } = req.query;

    if (!learnerId || !courseId || !targetSkillId) {
      return res.status(400).json({
        success: false,
        message: "learnerId, courseId and targetSkillId are required",
      });
    }

    const explanation = await explanationService.getRecommendationExplanation(
      learnerId,
      courseId,
      targetSkillId
    );

    if (!explanation) {
      return res.status(404).json({
        success: false,
        message: "No explanation found",
      });
    }

    return res.json({
      success: true,
      data: explanation,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to get explanation",
      error: error.message,
    });
  }
}

module.exports = {
  getShortestPathRecommendation,
  getCollaborativeRecommendations,
  getRecommendationExplanation,
};
