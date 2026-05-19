# Architecture

```txt
React Frontend
  -> Axios API calls
Express Backend
  -> Neo4j JavaScript Driver
Neo4j AuraDB
  -> Cypher graph queries
```

## Frontend

The frontend is a Vite React application. It contains:

```txt
services/      API clients
components/    reusable UI and graph components
pages/         Dashboard, My Learning Graph, Course Detail
```

## Backend

The backend is an Express application. It contains:

```txt
config/        Neo4j driver setup
queries/       Cypher strings
services/      query execution and formatting
controllers/   HTTP request handling
routes/        Express routes
utils/         graph formatting helpers
```

## Database

Neo4j AuraDB stores learners, skills, courses, certificates, and relationships.
The graph model supports traversal, shortest path, explanation, and
collaborative filtering queries.
