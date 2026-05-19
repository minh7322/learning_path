import api from "./api";

export async function getMyLearningGraph(learnerId) {
  const response = await api.get(`/graph/my-learning-graph/${learnerId}`);
  return response.data.data;
}
