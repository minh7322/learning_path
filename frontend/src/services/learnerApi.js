import api from "./api";

export async function getAllLearners() {
  const response = await api.get("/learners");
  return response.data.data;
}

export async function getLearnerById(learnerId) {
  const response = await api.get(`/learners/${learnerId}`);
  return response.data.data;
}
