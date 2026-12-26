const buildGraph = require("./graph");
const edges = require("../seed/edge.json");

const graph = buildGraph(edges); // run it

for (const place in graph) {
  console.log(place, graph[place].length);
}

console.log(graph.skit); // see SKIT's edges in full
