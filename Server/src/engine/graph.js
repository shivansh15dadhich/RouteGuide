function buildGraph(edges) {
  const graph = {};

  for (const edge of edges) {
    if (!graph[edge.from]) {
      graph[edge.from] = [];
    }
    graph[edge.from].push(edge);

    // every edge works both ways, so add the return trip too
    const back = { ...edge, from: edge.to, to: edge.from };
    if (!graph[back.from]) {
      graph[back.from] = [];
    }
    graph[back.from].push(back);
  }
  return graph;
}
module.exports = buildGraph;
