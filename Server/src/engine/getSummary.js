const pricing = require("../seed/pricing.json");
const { getBusFare, getAutoFare } = require("./fares");

function getSummary(legs) {
  const legsWithCost = [];
  let cost = 0;
  let time = 0;
  let vehicles = 0;

  for (const leg of legs) {
    let legCost = leg.cost_inr; // shared auto and walk
    let wait = 0;

    if (leg.mode === "bus") {
      legCost = getBusFare(leg.distance_km);
      wait = pricing.frequency_min[leg.route_id] / 2; // average wait for this bus
    } else if (leg.mode === "auto") {
      legCost = getAutoFare(leg.distance_km);
    }

    cost += legCost;
    time += leg.duration_min + wait;

    if (leg.mode !== "walk") {
      // everything except walking
      vehicles += 1;
    }

    // a copy of the leg with its own cost and wait, for the step list
    legsWithCost.push({ ...leg, cost_inr: legCost, wait_min: wait });
  }

  return {
    legs: legsWithCost,
    total_cost_inr: cost,
    total_time_min: time,
    transfers: Math.max(vehicles - 1, 0),
  };
}

module.exports = getSummary;
