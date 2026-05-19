MERGE (c1:Course {id: "C001"}) SET c1 += {
  title: "Python Foundation",
  level: "Beginner",
  duration: 20,
  provider: "LearningHub"
}
MERGE (c2:Course {id: "C002"}) SET c2 += {
  title: "Data Analysis with Python",
  level: "Intermediate",
  duration: 30,
  provider: "LearningHub"
}
MERGE (c3:Course {id: "C003"}) SET c3 += {
  title: "Machine Learning Foundation",
  level: "Intermediate",
  duration: 40,
  provider: "AI Academy"
}
MERGE (c4:Course {id: "C004"}) SET c4 += {
  title: "Fullstack Web Development",
  level: "Intermediate",
  duration: 45,
  provider: "Web Academy"
}
MERGE (c5:Course {id: "C005"}) SET c5 += {
  title: "Graph Database and Recommendation",
  level: "Advanced",
  duration: 35,
  provider: "Neo4j Academy"
}
MERGE (c6:Course {id: "C006"}) SET c6 += {
  title: "Advanced Business Intelligence",
  level: "Advanced",
  duration: 40,
  provider: "Data Academy"
}
MERGE (c7:Course {id: "C007"}) SET c7 += {
  title: "Deep Learning Specialization",
  level: "Advanced",
  duration: 50,
  provider: "AI Academy"
}
MERGE (c8:Course {id: "C008"}) SET c8 += {
  title: "Advanced Backend with Node.js",
  level: "Advanced",
  duration: 45,
  provider: "Web Academy"
};
