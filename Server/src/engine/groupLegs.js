function groupLegs(route) {
  const legs = [];

  for (const edge of route) {
    const last = legs[legs.length - 1]; // the leg before this one

    // 1. if last exists, AND both are "bus", AND the route_id is the same:
    if (
      last &&
      last.mode === "bus" &&
      edge.mode === "bus" &&
      last.route_id === edge.route_id
    ) {
      last.to = edge.to;
      last.distance_km += edge.distance_km;
      last.duration_min += edge.duration_min;
    } else {
      legs.push({ ...edge });
    }
    //      - last.to becomes edge.to
    //      - add edge.distance_km to last.distance_km
    //      - add edge.duration_min to last.duration_min
    // 2. otherwise: push a copy of the edge, { ...edge }
  }

  return legs;
}

module.exports = groupLegs;
