const learnerService = require("../services/learner.service");

async function getAllLearners(req, res) {
  try {
    const learners = await learnerService.getAllLearners();

    res.json({
      success: true,
      data: learners,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to get learners",
      error: error.message,
    });
  }
}

async function getLearnerById(req, res) {
  try {
    const { learnerId } = req.params;
    const learner = await learnerService.getLearnerById(learnerId);

    if (!learner) {
      return res.status(404).json({
        success: false,
        message: "Learner not found",
      });
    }

    return res.json({
      success: true,
      data: learner,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to get learner",
      error: error.message,
    });
  }
}

module.exports = {
  getAllLearners,
  getLearnerById,
};
