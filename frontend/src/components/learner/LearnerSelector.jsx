function LearnerSelector({ learners, selectedLearnerId, onChange }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
      <label className="mb-3 block text-sm font-medium text-slate-300">
        Chọn học viên
      </label>

      <select
        value={selectedLearnerId}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/20 bg-zinc-900/80 px-4 py-2.5 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/50 text-white shadow-inner transition-colors duration-200"
      >
        {learners.map((learner) => (
          <option key={learner.id} value={learner.id}>
            {learner.id} - {learner.name}
          </option>
        ))}
      </select>
    </section>
  );
}

export default LearnerSelector;
