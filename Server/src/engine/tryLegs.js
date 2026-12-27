const buildGraph = require("./graph");
const findRoutes = require("./findRoutes");
const groupLegs = require("./groupLegs");
const edges = require("../seed/edge.json");

const graph = buildGraph(edges);
const routes = findRoutes(graph, "skit", "jaipur_junction");

for (const route of routes) {
  console.log("--- journey");
  for (const leg of groupLegs(route)) {
    console.log(
      leg.mode,
      leg.from,
      "->",
      leg.to,
      leg.distance_km.toFixed(1),
      "km",
      leg.duration_min,
      "min",
    );
  }
}
