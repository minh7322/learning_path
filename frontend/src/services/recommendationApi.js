import api from "./api";

export async function getShortestPathRecommendation(learnerId, targetSkillId) {
  const response = await api.get("/recommendations/shortest-path", {
    params: {
      learnerId,
      targetSkillId,
    },
  });

  return response.data.data;
}

export async function getCollaborativeRecommendations(learnerId) {
  const response = await api.get(`/recommendations/collaborative/${learnerId}`);
  return response.data.data;
}

export async function getRecommendationExplanation(
  learnerId,
  courseId,
  targetSkillId
) {
  const response = await api.get("/recommendations/explanation", {
    params: {
      learnerId,
      courseId,
      targetSkillId,
    },
  });

  return response.data.data;
}
