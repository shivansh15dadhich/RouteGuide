const buildGraph = require("./graph");
const findRoutes = require("./findRoutes");
const groupLegs = require("./groupLegs");
const getSummary = require("./getSummary");
const edges = require("../seed/edge.json");

const graph = buildGraph(edges);
const routes = findRoutes(graph, "skit", "jaipur_junction");

for (const route of routes) {
  const s = getSummary(groupLegs(route));
  console.log(
    s.total_cost_inr,
    "rupees |",
    s.total_time_min,
    "min |",
    s.transfers,
    "changes",
  );
}
