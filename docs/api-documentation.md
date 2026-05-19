# API Documentation

Base URL:

```txt
http://localhost:5000/api
```

## 1. Learner APIs

### Get all learners

```txt
GET /learners
```

### Get learner by ID

```txt
GET /learners/:learnerId
```

Example:

```txt
GET /learners/L001
```

Returns learner profile, achieved skills, and learned courses.

## 2. Course APIs

### Get all courses

```txt
GET /courses
```

### Get course detail

```txt
GET /courses/:courseId
```

Example:

```txt
GET /courses/C002
```

Returns course information, required skills, taught skills, and certificates.

## 3. Graph APIs

### Get My Learning Graph

```txt
GET /graph/my-learning-graph/:learnerId
```

Example:

```txt
GET /graph/my-learning-graph/L001
```

Response includes:

- `nodes`
- `edges`

## 4. Recommendation APIs

### Shortest Path Recommendation

```txt
GET /recommendations/shortest-path?learnerId=L001&targetSkillId=S007
```

Response includes:

- shortest path graph
- recommended courses

### Collaborative Filtering Recommendation

```txt
GET /recommendations/collaborative/:learnerId
```

Example:

```txt
GET /recommendations/collaborative/L001
```

### Recommendation Explanation

```txt
GET /recommendations/explanation?learnerId=L001&courseId=C002&targetSkillId=S007
```

Response includes:

- explanation text
- graph path

## 5. Health Check

```txt
GET /
```

Returns a basic message confirming that the API is running.
