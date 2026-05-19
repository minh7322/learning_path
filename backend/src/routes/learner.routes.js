const express = require("express");
const learnerController = require("../controllers/learner.controller");

const router = express.Router();

router.get("/", learnerController.getAllLearners);
router.get("/:learnerId", learnerController.getLearnerById);

module.exports = router;
