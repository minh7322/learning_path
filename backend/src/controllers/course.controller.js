const courseService = require("../services/course.service");

async function getAllCourses(req, res) {
  try {
    const courses = await courseService.getAllCourses();

    res.json({
      success: true,
      data: courses,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to get courses",
      error: error.message,
    });
  }
}

async function getCourseDetail(req, res) {
  try {
    const { courseId } = req.params;
    const course = await courseService.getCourseDetail(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.json({
      success: true,
      data: course,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to get course detail",
      error: error.message,
    });
  }
}

module.exports = {
  getAllCourses,
  getCourseDetail,
};
