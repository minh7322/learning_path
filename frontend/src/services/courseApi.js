import api from "./api";

export async function getAllCourses() {
  const response = await api.get("/courses");
  return response.data.data;
}

export async function getCourseDetail(courseId) {
  const response = await api.get(`/courses/${courseId}`);
  return response.data.data;
}
