const neo4j = require("neo4j-driver");

function serializeValue(value) {
  if (neo4j.isInt(value)) {
    return value.toNumber();
  }

  if (Array.isArray(value)) {
    return value.map(serializeValue);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        serializeValue(nestedValue),
      ])
    );
  }

  return value;
}

function serializeNode(node) {
  return serializeValue(node.properties);
}

module.exports = {
  serializeNode,
  serializeValue,
};
