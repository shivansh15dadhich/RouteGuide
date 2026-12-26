const findRoutes = require("./findRoutes");
const buildGraph = require("./graph");
const edges = require("../seed/edge.json");
const graph = buildGraph(edges);
const routes = findRoutes(graph, "skit", "jaipur_junction");
for (const route of routes) {
  console.log(route.map((edge) => edge.mode).join(" -> "));
}
