const legends = [
  {
    label: "Học viên",
    color: "#38bdf8", // sky-400
  },
  {
    label: "Kỹ năng đã đạt",
    color: "#34d399", // emerald-400
  },
  {
    label: "Khóa đã học",
    color: "#818cf8", // indigo-400
  },
  {
    label: "Kỹ năng liên quan",
    color: "#94a3b8", // slate-400
  },
  {
    label: "Khóa gợi ý",
    color: "#fbbf24", // amber-400
  },
  {
    label: "Chứng chỉ",
    color: "#fb923c", // orange-400
  },
];

function GraphLegend() {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
      <h3 className="mb-3 text-sm font-semibold text-slate-100 flex items-center gap-2">
        <i className="fa-solid fa-list-ul"></i> Chú thích
      </h3>

      <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
        {legends.map((item) => (
          <div key={item.label} className="flex min-w-0 items-center gap-2">
            <span
              className="inline-block h-3.5 w-3.5 shrink-0 rounded-full shadow-[0_0_8px_currentColor]"
              style={{ backgroundColor: item.color, color: item.color }}
            />
            <span className="truncate text-slate-300 font-light">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GraphLegend;
