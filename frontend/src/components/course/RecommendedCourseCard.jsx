function RecommendedCourseCard({ course, onExplain }) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.1)] backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
            {course.title}
          </h3>

          <p className="mt-1 text-sm text-slate-400 font-light">Mã khóa học: <span className="text-slate-300 font-medium">{course.id}</span></p>

          <div className="mt-4 flex flex-wrap gap-2">
            {course.level && (
              <span className="rounded-full border border-sky-500/30 bg-sky-500/20 px-3 py-1 text-xs font-medium text-sky-400">
                {course.level}
              </span>
            )}

            {course.duration && (
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-slate-300">
                {course.duration} giờ
              </span>
            )}

            {course.provider && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-400">
                {course.provider}
              </span>
            )}
          </div>

          {course.reason && (
            <p className="mt-4 rounded-xl bg-white/5 p-3 text-sm leading-6 text-slate-300 border border-white/5 italic">
              "{course.reason}"
            </p>
          )}
        </div>

        {onExplain && (
          <button
            type="button"
            onClick={() => onExplain(course)}
            className="md:max-w-[200px] w-full md:w-auto shrink-0 rounded-xl border border-amber-500/50 bg-gradient-to-r from-amber-500/20 to-amber-600/20 px-4 py-2.5 text-center md:text-left text-sm font-medium leading-5 text-amber-300 hover:from-amber-500/40 hover:to-amber-600/40 hover:text-amber-100 hover:border-amber-400 transition-all duration-300 shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]"
          >
            <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
            Vì sao gợi ý khóa này?
          </button>
        )}
      </div>
    </article>
  );
}

export default RecommendedCourseCard;
