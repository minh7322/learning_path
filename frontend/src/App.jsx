import { useEffect, useState } from "react";

import Navbar from "./components/common/Navbar";
import CourseDetail from "./pages/CourseDetail";
import Dashboard from "./pages/Dashboard";
import MyLearningGraph from "./pages/MyLearningGraph";

function getPageFromHash() {
  const page = window.location.hash.replace("#", "");

  if (["dashboard", "graph", "graph-explanation", "course"].includes(page)) {
    return page;
  }

  return "dashboard";
}

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getPageFromHash());
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  function handleChangePage(page) {
    window.location.hash = page;
    setCurrentPage(page);
  }

  return (
    <>
      <Navbar
        currentPage={currentPage === "graph-explanation" ? "graph" : currentPage}
        onChangePage={handleChangePage}
      />
      {currentPage === "dashboard" && <Dashboard />}
      {currentPage === "graph" && <MyLearningGraph />}
      {currentPage === "graph-explanation" && <MyLearningGraph autoExplain />}
      {currentPage === "course" && <CourseDetail />}
    </>
  );
}

export default App;
