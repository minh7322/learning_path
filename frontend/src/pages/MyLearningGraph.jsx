import { useEffect, useState } from "react";

import { getAllLearners } from "../services/learnerApi";
import { getMyLearningGraph } from "../services/graphApi";
import {
  getCollaborativeRecommendations,
  getRecommendationExplanation,
  getShortestPathRecommendation,
} from "../services/recommendationApi";

import RecommendedCourseCard from "../components/course/RecommendedCourseCard";
import GraphLegend from "../components/graph/GraphLegend";
import LearningGraph from "../components/graph/LearningGraph";
import LearnerSelector from "../components/learner/LearnerSelector";

const DEFAULT_TARGET_SKILL_ID = "S007";

const targetSkills = [
  { id: "S007", label: "Machine Learning Basic" },
  { id: "S008", label: "Model Evaluation" },
  { id: "S009", label: "Deep Learning Basic" },
  { id: "S010", label: "Neural Networks" },
  { id: "S019", label: "Recommendation System" },
];

function EmptyState({ children }) {
  return (
    <div className="rounded-xl border border-dashed border-white/20 p-4 text-sm text-slate-400">
      {children}
    </div>
  );
}

function mergeGraphs(baseGraph, pathGraph, recommendedCourses, explanationGraph) {
  const nodeMap = new Map();
  const edgeMap = new Map();
  const recommendedCourseIds = new Set(
    (recommendedCourses || []).map((course) => course.id)
  );

  (baseGraph?.nodes || []).forEach((node) => {
    nodeMap.set(node.id, node);
  });

  (baseGraph?.edges || []).forEach((edge) => {
    edgeMap.set(edge.id, edge);
  });

  (pathGraph?.nodes || []).forEach((node) => {
    const existingNode = nodeMap.get(node.id);
    const isRecommendedCourse = recommendedCourseIds.has(node.id);

    nodeMap.set(node.id, {
      ...existingNode,
      ...node,
      type: isRecommendedCourse
        ? "recommendedCourse"
        : existingNode?.type || node.type,
      status: isRecommendedCourse
        ? "recommended"
        : existingNode?.status || node.status || "path",
    });
  });

  (pathGraph?.edges || []).forEach((edge) => {
    edgeMap.set(edge.id, {
      ...edgeMap.get(edge.id),
      ...edge,
      isPath: true,
    });
  });

  (explanationGraph?.nodes || []).forEach((node) => {
    const existingNode = nodeMap.get(node.id);
    const isRecommendedCourse = recommendedCourseIds.has(node.id);

    nodeMap.set(node.id, {
      ...existingNode,
      ...node,
      type: isRecommendedCourse
        ? "recommendedCourse"
        : existingNode?.type || node.type,
      status: isRecommendedCourse
        ? "recommended"
        : existingNode?.status || node.status || "explanation",
    });
  });

  (explanationGraph?.edges || []).forEach((edge) => {
    edgeMap.set(edge.id, {
      ...edgeMap.get(edge.id),
      ...edge,
      isPath: true,
      isExplanation: true,
    });
  });

  return {
    nodes: Array.from(nodeMap.values()),
    edges: Array.from(edgeMap.values()),
  };
}

function MyLearningGraph({ autoExplain = false }) {
  const [learners, setLearners] = useState([]);
  const [selectedLearnerId, setSelectedLearnerId] = useState("L001");
  const [targetSkillId, setTargetSkillId] = useState(DEFAULT_TARGET_SKILL_ID);

  const [graph, setGraph] = useState(null);
  const [shortestPathGraph, setShortestPathGraph] = useState(null);
  const [mergedGraph, setMergedGraph] = useState(null);
  const [pathCourses, setPathCourses] = useState([]);
  const [collaborativeCourses, setCollaborativeCourses] = useState([]);
  const [explanation, setExplanation] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLearners() {
      try {
        const data = await getAllLearners();
        setLearners(data);

        if (data.length > 0) {
          setSelectedLearnerId(data[0].id);
        }
      } catch (fetchError) {
        console.error("Failed to fetch learners:", fetchError);
        setError("Không tải được danh sách học viên. Kiểm tra backend port 5001.");
      }
    }

    fetchLearners();
  }, []);

  useEffect(() => {
    if (!selectedLearnerId) {
      return;
    }

    async function fetchData() {
      setLoading(true);
      setError("");
      setExplanation(null);
      setMergedGraph(null);

      let graphData = null;
      let pathGraphData = { nodes: [], edges: [] };
      let pathCourseData = [];

      try {
        graphData = await getMyLearningGraph(selectedLearnerId);
        setGraph(graphData);
      } catch (fetchError) {
        console.error("Failed to fetch graph:", fetchError);
        graphData = { nodes: [], edges: [] };
        setGraph(graphData);
        setError("Không tải được My Learning Graph.");
      }

      try {
        const pathData = await getShortestPathRecommendation(
          selectedLearnerId,
          targetSkillId
        );
        pathGraphData = pathData.graph || { nodes: [], edges: [] };
        pathCourseData = pathData.recommendedCourses || [];
        setShortestPathGraph(pathGraphData);
        setPathCourses(pathCourseData);
      } catch (fetchError) {
        console.error("No shortest path found:", fetchError);
        pathGraphData = { nodes: [], edges: [] };
        pathCourseData = [];
        setShortestPathGraph(pathGraphData);
        setPathCourses([]);
      } finally {
        setMergedGraph(mergeGraphs(graphData, pathGraphData, pathCourseData));
      }

      try {
        const collaborativeData = await getCollaborativeRecommendations(
          selectedLearnerId
        );
        setCollaborativeCourses(collaborativeData || []);
      } catch (fetchError) {
        console.error("Failed to fetch collaborative recommendations:", fetchError);
        setCollaborativeCourses([]);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [selectedLearnerId, targetSkillId]);

  useEffect(() => {
    if (!autoExplain || explanation || pathCourses.length === 0) {
      return;
    }

    handleExplain(pathCourses[0]);
  }, [autoExplain, explanation, pathCourses]);

  async function handleExplain(course) {
    try {
      const data = await getRecommendationExplanation(
        selectedLearnerId,
        course.id,
        targetSkillId
      );

      setExplanation(data);
      setMergedGraph(
        mergeGraphs(graph, shortestPathGraph, pathCourses, data.graph)
      );
    } catch (fetchError) {
      console.error("Failed to fetch explanation:", fetchError);
      setExplanation({
        text: "Chưa tìm được đường giải thích cho khóa học này. Có thể khóa học đến từ collaborative filtering hoặc không nằm trực tiếp trên shortest path.",
        graph: null,
      });
    }
  }

  const selectedLearner = learners.find(
    (learner) => learner.id === selectedLearnerId
  );

  return (
    <main className="min-h-screen bg-transparent text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
        <header className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-[slideUp_0.6s_ease-out_backwards]">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-sky-400">
                Learning Path Recommender
              </p>
              <h1 className="mt-2 text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                My Learning Graph
              </h1>
            </div>

            {selectedLearner && (
              <div className="text-sm text-slate-400 font-light">
                Đang xem:{" "}
                <span className="font-semibold text-slate-100">
                  {selectedLearner.name}
                </span>{" "}
                <span className="text-white/30 px-1">•</span> {selectedLearner.goal}
              </div>
            )}
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(220px,1fr)_minmax(220px,1fr)_minmax(320px,1.4fr)] animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.1s]">
          <LearnerSelector
            learners={learners}
            selectedLearnerId={selectedLearnerId}
            onChange={setSelectedLearnerId}
          />

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
            <label className="mb-3 block text-sm font-medium text-slate-300">
              Kỹ năng mục tiêu
            </label>

            <select
              value={targetSkillId}
              onChange={(event) => setTargetSkillId(event.target.value)}
              className="w-full rounded-xl border border-white/20 bg-zinc-900/80 px-4 py-2.5 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/50 text-white shadow-inner transition-colors duration-200"
            >
              {targetSkills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.id} - {skill.label}
                </option>
              ))}
            </select>
          </section>

          <GraphLegend />
        </section>

        {loading && (
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-400 shadow-sm backdrop-blur-xl">
            Đang tải dữ liệu graph và recommendation...
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 backdrop-blur-xl">
            {error}
          </div>
        )}

        <section className="grid grid-cols-1 gap-6 animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.2s]">
          <LearningGraph
            graph={mergedGraph || graph}
            title="My Learning Graph - Personalized Path"
          />
        </section>

        {explanation && (
          <section className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.3s]">
            <h2 className="mb-3 text-lg font-bold text-amber-400 flex items-center gap-2">
              <i className="fa-solid fa-lightbulb"></i>
              Vì sao tôi được gợi ý khóa này?
            </h2>
            <p className="text-sm leading-6 text-amber-200 font-light">{explanation.text}</p>
          </section>
        )}

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2 animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.4s]">
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <i className="fa-solid fa-route text-sky-400"></i>
                Gợi ý theo Shortest Path
              </h2>
              <p className="mt-2 text-sm text-slate-400 font-light">
                Các khóa học giúp nối kỹ năng hiện tại tới kỹ năng mục tiêu.
              </p>
            </div>

            {pathCourses.length === 0 ? (
              <EmptyState>
                Chưa tìm thấy khóa học nằm trực tiếp trên shortest path. Hãy thử chọn kỹ năng mục tiêu khác như Machine Learning Basic hoặc Recommendation System.
              </EmptyState>
            ) : (
              pathCourses.map((course) => (
                <RecommendedCourseCard
                  key={course.id}
                  course={course}
                  onExplain={handleExplain}
                />
              ))
            )}
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <i className="fa-solid fa-users text-violet-400"></i>
                Gợi ý theo Collaborative Filtering
              </h2>
              <p className="mt-2 text-sm text-slate-400 font-light">
                Dựa trên các học viên có profile kỹ năng tương tự.
              </p>
            </div>

            {collaborativeCourses.length === 0 ? (
              <EmptyState>
                Chưa có khóa học gợi ý từ collaborative filtering.
              </EmptyState>
            ) : (
              collaborativeCourses.map((course) => (
                <RecommendedCourseCard key={course.id} course={course} />
              ))
            )}
          </section>
        </section>
      </div>
    </main>
  );
}

export default MyLearningGraph;
