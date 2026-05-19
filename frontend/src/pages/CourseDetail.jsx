import { useEffect, useState } from "react";

import { getAllCourses, getCourseDetail } from "../services/courseApi";

function SkillBadge({ skill, type }) {
  const colorClass =
    type === "required"
      ? "bg-rose-500/20 text-rose-400 border-rose-500/30"
      : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";

  return (
    <span className={`rounded-full border px-3 py-2 text-sm font-medium ${colorClass}`}>
      {skill.id} - {skill.name}
    </span>
  );
}

function InfoBadge({ children, tone = "slate" }) {
  const toneClass = {
    slate: "bg-white/10 text-slate-300 border-white/10",
    blue: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    purple: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  }[tone];

  return (
    <span className={`rounded-full border px-3 py-1 text-sm font-medium ${toneClass}`}>
      {children}
    </span>
  );
}

function EmptyPanel({ children }) {
  return (
    <p className="rounded-xl border border-dashed border-white/20 p-4 text-sm text-slate-400">
      {children}
    </p>
  );
}

function CourseDetail() {
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState("C001");
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCourses() {
      try {
        const data = await getAllCourses();
        setCourses(data);

        if (data.length > 0) {
          setSelectedCourseId(data[0].id);
        }
      } catch (fetchError) {
        console.error("Failed to fetch courses:", fetchError);
        setError("Không tải được danh sách khóa học.");
      }
    }

    fetchCourses();
  }, []);

  useEffect(() => {
    if (!selectedCourseId) {
      return;
    }

    async function fetchCourseDetail() {
      try {
        setLoading(true);
        setError("");
        const data = await getCourseDetail(selectedCourseId);
        setCourse(data);
      } catch (fetchError) {
        console.error("Failed to fetch course detail:", fetchError);
        setCourse(null);
        setError("Không tải được chi tiết khóa học.");
      } finally {
        setLoading(false);
      }
    }

    fetchCourseDetail();
  }, [selectedCourseId]);

  return (
    <main className="min-h-screen bg-transparent text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
        <header className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-[slideUp_0.6s_ease-out_backwards]">
          <p className="text-sm font-medium uppercase tracking-wider text-amber-400">
            Course Knowledge Graph
          </p>
          <h1 className="mt-2 text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            Course Detail
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400 font-light">
            Xem chi tiết một khóa học: kỹ năng yêu cầu, kỹ năng được dạy và
            chứng chỉ được cấp.
          </p>
        </header>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.1s]">
          <label className="mb-3 block text-sm font-medium text-slate-300">
            Chọn khóa học
          </label>

          <select
            value={selectedCourseId}
            onChange={(event) => setSelectedCourseId(event.target.value)}
            className="w-full rounded-xl border border-white/20 bg-zinc-900/80 px-4 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/50 text-white shadow-inner transition-colors duration-200"
          >
            {courses.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} - {item.title}
              </option>
            ))}
          </select>
        </section>

        {loading && (
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-400 shadow-sm backdrop-blur-xl">
            Đang tải chi tiết khóa học...
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 backdrop-blur-xl">
            {error}
          </div>
        )}

        {course && (
          <>
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.2s]">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-100">
                    {course.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Mã khóa học: {course.id}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-2 md:mt-0">
                  <InfoBadge tone="blue">{course.level}</InfoBadge>
                  <InfoBadge>{course.duration} giờ</InfoBadge>
                  <InfoBadge tone="purple">{course.provider}</InfoBadge>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3 animate-[slideUp_0.6s_ease-out_backwards] [animation-delay:0.3s]">
              <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                <h2 className="mb-5 text-xl font-bold text-slate-100 flex items-center gap-2">
                  <i className="fa-solid fa-clipboard-list text-rose-400"></i>
                  Kỹ năng yêu cầu
                </h2>

                {course.requiredSkills.length === 0 ? (
                  <EmptyPanel>
                    Khóa học này không yêu cầu kỹ năng đầu vào.
                  </EmptyPanel>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {course.requiredSkills.map((skill) => (
                      <SkillBadge key={skill.id} skill={skill} type="required" />
                    ))}
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                <h2 className="mb-5 text-xl font-bold text-slate-100 flex items-center gap-2">
                  <i className="fa-solid fa-book-open text-emerald-400"></i>
                  Kỹ năng được dạy
                </h2>

                {course.taughtSkills.length === 0 ? (
                  <EmptyPanel>Chưa có dữ liệu kỹ năng được dạy.</EmptyPanel>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {course.taughtSkills.map((skill) => (
                      <SkillBadge key={skill.id} skill={skill} type="taught" />
                    ))}
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                <h2 className="mb-5 text-xl font-bold text-slate-100 flex items-center gap-2">
                  <i className="fa-solid fa-certificate text-amber-400"></i>
                  Chứng chỉ được cấp
                </h2>

                {course.certificates.length === 0 ? (
                  <EmptyPanel>Khóa học này chưa liên kết chứng chỉ.</EmptyPanel>
                ) : (
                  <div className="space-y-4">
                    {course.certificates.map((certificate) => (
                      <article
                        key={certificate.id}
                        className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 transition-all duration-300 hover:bg-amber-500/20 hover:-translate-y-1"
                      >
                        <h3 className="font-semibold text-amber-300">
                          {certificate.name}
                        </h3>
                        <p className="mt-1 text-sm text-amber-200/70 font-light">
                          Level: {certificate.level}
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

export default CourseDetail;
