const express = require("express");
const courseController = require("../controllers/course.controller");

const router = express.Router();

router.get("/", courseController.getAllCourses);
router.get("/:courseId", courseController.getCourseDetail);

module.exports = router;
