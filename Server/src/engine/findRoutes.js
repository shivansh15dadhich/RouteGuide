function findRoutes(graph, start, end) {
  const routes = [];

  function visit(place, path, visited) {
    // 1. if place is the end: push path into routes, then return
    if (place === end) return routes.push(path);
    for (const edge of graph[place]) {
      // 2. if visited already includes edge.to, skip it with "continue"
      if (visited.includes(edge.to)) continue;
      // an auto takes me the whole way, so skip it for only a part of the trip
      const isWholeTrip = place === start && edge.to === end;
      if (edge.mode === "auto" && !isWholeTrip) continue;
      // 3. call visit for edge.to, with
      //      path:    [...path, edge]
      //      visited: [...visited, edge.to]
      visit(edge.to, [...path, edge], [...visited, edge.to]);
    }
  }

  visit(start, [], [start]);
  return routes;
}
module.exports = findRoutes;
