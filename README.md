# Learning Path Recommender

A personalized learning path recommendation system using Neo4j AuraDB, an
Express.js backend, and a React frontend.

## 1. Project Overview

This project models learners, skills, courses, and certificates as a graph. It
uses relationships such as `ACHIEVED`, `HAS_LEARNED`, `REQUIRES_SKILL`,
`TEACHES_SKILL`, `GRANTS_CERTIFICATE`, and `PREREQUISITE_OF` to recommend
learning paths.

The main screen is **My Learning Graph**, which visualizes a learner's current
skills, recommended courses, and a personalized path toward a target skill.

## 2. Main Features

- Learner profile dashboard
- Personalized learning graph visualization
- Shortest path recommendation with Cypher
- Course recommendation based on graph traversal
- Explanation button for recommendation reasoning
- Collaborative filtering with Cypher
- Course detail page with required skills, taught skills, and certificate
- Neo4j AuraDB cloud integration

## 3. Tech Stack

Frontend:

- React
- Vite
- Axios
- Cytoscape.js
- Tailwind CSS

Backend:

- Node.js
- Express.js
- Neo4j JavaScript Driver
- dotenv
- cors

Database:

- Neo4j AuraDB
- Cypher Query Language

## 4. Folder Structure

```txt
learning-path-recommender/
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- routes/
|   |   |-- services/
|   |   |-- queries/
|   |   `-- utils/
|   |-- server.js
|   `-- package.json
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   `-- services/
|   `-- package.json
|-- database/
|   |-- schema/
|   |-- seed/
|   `-- queries/
|-- docs/
`-- README.md
```

## 5. Environment Variables

Create `backend/.env`:

```env
PORT=5000
NEO4J_URI=neo4j+s://your-database.databases.neo4j.io
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=your_password
NEO4J_DATABASE=neo4j
```

Do not commit `.env` to GitHub.

## 6. How To Run

Backend:

```powershell
cd backend
npm install
npm run dev
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

If Node.js is installed but not available in your terminal PATH on Windows:

```powershell
$env:Path = "C:\Program Files\nodejs;$env:Path"
```

Or use helper scripts from the project root:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-backend.ps1
powershell -ExecutionPolicy Bypass -File .\start-frontend.ps1
```

Backend:

```txt
http://localhost:5000
```

Frontend:

```txt
http://127.0.0.1:5173
```

## 7. Core API Endpoints

```txt
GET /api/learners
GET /api/learners/:learnerId
GET /api/courses
GET /api/courses/:courseId
GET /api/graph/my-learning-graph/:learnerId
GET /api/recommendations/shortest-path?learnerId=L001&targetSkillId=S007
GET /api/recommendations/collaborative/:learnerId
GET /api/recommendations/explanation?learnerId=L001&courseId=C002&targetSkillId=S007
```

## 8. Graph-Based Recommendation Logic

The system uses Neo4j to model relationships between learners, skills, courses,
and certificates.

Main node labels:

- Learner
- Skill
- Course
- Certificate

Main relationships:

- Learner -[:ACHIEVED]-> Skill
- Learner -[:HAS_LEARNED]-> Course
- Course -[:REQUIRES_SKILL]-> Skill
- Course -[:TEACHES_SKILL]-> Skill
- Course -[:GRANTS_CERTIFICATE]-> Certificate
- Skill -[:PREREQUISITE_OF]-> Skill

The system uses Cypher graph traversal to find a suitable path from a learner's
current skills to a target skill. Courses on this path become recommendations.

Collaborative filtering finds learners with similar achieved skills and
recommends courses learned by similar learners.

## 9. Screenshots

Screenshots are stored in `docs/screenshots/`:

- `dashboard.png`
- `my-learning-graph.png`
- `recommendation-explanation.png`
- `collaborative-filtering.png`
- `course-detail.png`
- `neo4j-graph.png` should be captured manually from Neo4j Aura Browser.

Neo4j Aura graph screenshot query:

```cypher
MATCH p = (n)-[r]->(m)
RETURN p
LIMIT 100;
```

## 10. Demo Flow

1. Open Dashboard.
2. Select a learner.
3. Review achieved skills and learned courses.
4. Open My Learning Graph.
5. Select a target skill.
6. View the personalized path and recommended course.
7. Click the explanation button.
8. Show the explanation path.
9. Show collaborative filtering recommendations.
10. Open Course Detail and show required skills, taught skills, and certificates.

## 11. Presentation Script

```txt
1. Introduce the problem:
   Personalized learning paths are difficult to recommend because learners,
   skills, courses, and certificates are highly connected.

2. Explain why Neo4j is used:
   Neo4j represents this connected data naturally as nodes and relationships.

3. Explain the graph model:
   Learner, Skill, Course, and Certificate are nodes. Relationships describe
   achieved skills, learned courses, prerequisites, taught skills, and issued
   certificates.

4. Demo Dashboard:
   Show learner profile, achieved skills, learned courses, and learning goal.

5. Demo My Learning Graph:
   Show learner node, achieved skills, recommended course, target skill, and
   highlighted learning path.

6. Demo explanation:
   Explain why a course is recommended by showing the path in the graph.

7. Demo collaborative filtering:
   Recommend courses from learners with similar skills.

8. Demo Course Detail:
   Show required skills, taught skills, and certificate for a course.
```
