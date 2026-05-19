# Screenshots

Generated frontend screenshots:

- `dashboard.png`
- `my-learning-graph.png`
- `recommendation-explanation.png`
- `collaborative-filtering.png`
- `course-detail.png`

Manual Neo4j Aura screenshot still needed:

- `neo4j-graph.png`

Open Neo4j Aura Browser and run:

```cypher
MATCH p = (n)-[r]->(m)
RETURN p
LIMIT 100;
```

Then save the screenshot as:

```txt
docs/screenshots/neo4j-graph.png
```
