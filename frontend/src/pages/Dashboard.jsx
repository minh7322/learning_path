import { useEffect, useState } from "react";

import { getAllLearners, getLearnerById } from "../services/learnerApi";
import LearnerSelector from "../components/learner/LearnerSelector";

function StatCard({ title, value, description }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 hover:bg-white/10 hover:-translate-y-1">
      <p className="text-sm font-medium text-slate-400">{title}</p>
      <h3 className="mt-2 text-3xl font-bold text-slate-100">{value}</h3>
      {description && (
        <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
      )}
    </section>
  );
}

function Badge({ children, tone = "slate" }) {
  const toneClass = {
    slate: "bg-white/10 text-slate-300 border-white/10",
    blue: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    green: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    indigo: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  }[tone];

  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium border ${toneClass}`}>
      {children}
    </span>
  );
}

function EmptyPanel({ children }) {
  return (
    <div className="rounded-xl border border-dashed border-white/20 p-4 text-sm text-slate-400">
      {children}
    </div>
  );
}

function Dashboard() {
  const [learners, setLearners] = useState([]);
  const [selectedLearnerId, setSelectedLearnerId] = useState("L001");
  const [learner, setLearner] = useState(null);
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

    async function fetchLearnerDetail() {
      try {
        setLoading(true);
        setError("");
        const data = await getLearnerById(selectedLearnerId);
        setLearner(data);
      } catch (fetchError) {
        console.error("Failed to fetch learner detail:", fetchError);
        setLearner(null);
        setError("Không tải được hồ sơ học viên.");
      } finally {
        setLoading(false);
      }
    }

    fetchLearnerDetail();
  }, [selectedLearnerId]);

  const skillCount = learner?.skills?.length || 0;
  const learnedCourseCount = learner?.learnedCourses?.length || 0;

  return (
    <main className="min-h-screen bg-transparent text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
        <header className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-[slideUp_0.6s_ease-out_backwards]">
          <p className="text-sm font-medium uppercase tracking-wider text-sky-400">
            Learning Path Recommender
          </p>
          <h1 className="mt-2 text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Dashboard</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400 font-light">
            Tổng quan hồ sơ học tập, kỹ năng đã đạt, khóa học đã hoàn thành và
            mục tiêu cá nhân của từng learner.
          </p>
        </header>

        <div className="animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.1s]">
          <LearnerSelector
            learners={learners}
            selectedLearnerId={selectedLearnerId}
            onChange={setSelectedLearnerId}
          />
        </div>

        {loading && (
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-400 shadow-sm backdrop-blur-xl">
            Đang tải dữ liệu học viên...
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 backdrop-blur-xl">
            {error}
          </div>
        )}

        {learner && (
          <>
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.2s]">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-100">
                    {learner.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Mã học viên: {learner.id}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge tone="indigo">Level: {learner.level}</Badge>
                  <Badge tone="green">Goal: {learner.goal}</Badge>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 gap-6 md:grid-cols-3 animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.3s]">
              <StatCard
                title="Kỹ năng đã đạt"
                value={skillCount}
                description="Các skill learner đã có trong graph."
              />
              <StatCard
                title="Khóa học đã học"
                value={learnedCourseCount}
                description="Các course learner đã hoàn thành."
              />
              <StatCard
                title="Mục tiêu học tập"
                value={learner.goal ? "1" : "0"}
                description={learner.goal || "Chưa có mục tiêu."}
              />
            </section>

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-2 animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.4s]">
              <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                <h2 className="mb-5 text-xl font-bold text-slate-100">
                  Kỹ năng đã đạt
                </h2>

                {skillCount === 0 ? (
                  <EmptyPanel>Học viên chưa có kỹ năng nào.</EmptyPanel>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {learner.skills.map((skill) => (
                      <Badge key={skill.id} tone="green">
                        {skill.id} - {skill.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                <h2 className="mb-5 text-xl font-bold text-slate-100">
                  Khóa học đã học
                </h2>

                {learnedCourseCount === 0 ? (
                  <EmptyPanel>Học viên chưa học khóa nào.</EmptyPanel>
                ) : (
                  <div className="space-y-4">
                    {learner.learnedCourses.map((course) => (
                      <article
                        key={course.id}
                        className="rounded-xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
                      >
                        <h3 className="font-semibold text-slate-100">
                          {course.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-400 font-light">
                          {course.provider} <span className="text-white/30 px-1">•</span> {course.level} <span className="text-white/30 px-1">•</span>{" "}
                          {course.duration} giờ
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export default Dashboard;
