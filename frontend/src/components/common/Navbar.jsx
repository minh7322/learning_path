function Navbar({ currentPage, onChangePage }) {
  const navItems = [
    {
      key: "dashboard",
      label: "Dashboard",
    },
    {
      key: "graph",
      label: "My Learning Graph",
    },
    {
      key: "course",
      label: "Course Detail",
    },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <h1 className="flex items-center gap-2 truncate text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-400">
            <span className="text-sky-400 text-xl"><i className="fa-solid fa-graduation-cap"></i></span>
            Learning Path Recommender
          </h1>
          <p className="truncate text-xs text-slate-400 font-light">
            Neo4j Graph-based Recommendation System
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap justify-end gap-2">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onChangePage(item.key)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 border ${
                currentPage === item.key
                  ? "bg-sky-500/10 text-sky-400 border-sky-500/30 shadow-[0_0_15px_rgba(14,165,233,0.15)]"
                  : "text-slate-400 border-transparent hover:bg-white/5 hover:text-white hover:border-white/10"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
