function groupLegs(route) {
  const legs = [];

  for (const edge of route) {
    const last = legs[legs.length - 1]; // the leg before this one

    // same bus as the last leg? then it is one longer ride
    if (
      last &&
      last.mode === "bus" &&
      edge.mode === "bus" &&
      last.route_id === edge.route_id
    ) {
      last.to = edge.to;
      last.distance_km += edge.distance_km;
      last.duration_min += edge.duration_min;
      last.stops.push(edge.to);
    } else {
      // stops = every place on this leg, in order. The map draws its line through them
      legs.push({ ...edge, stops: [edge.from, edge.to] });
    }
  }

  return legs;
}

module.exports = groupLegs;
