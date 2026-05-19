const graphService = require("../services/graph.service");

async function getMyLearningGraph(req, res) {
  try {
    const { learnerId } = req.params;
    const graph = await graphService.getMyLearningGraph(learnerId);

    if (!graph) {
      return res.status(404).json({
        success: false,
        message: "Learner graph not found",
      });
    }

    return res.json({
      success: true,
      data: graph,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to get my learning graph",
      error: error.message,
    });
  }
}

module.exports = {
  getMyLearningGraph,
};
