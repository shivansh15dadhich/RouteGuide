const pricing = require("../seed/pricing.json");
const { getBusFare, getAutoFare } = require("./fares");

function getSummary(legs) {
  let cost = 0;
  let time = 0;
  let vehicles = 0;

  for (const leg of legs) {
    time += leg.duration_min; // ride time, for every mode

    if (leg.mode === "bus") {
      cost += getBusFare(leg.distance_km);
      time += pricing.frequency_min / 2; // average wait
    } else if (leg.mode === "auto") {
      cost += getAutoFare(leg.distance_km);
    } else {
      cost += leg.cost_inr; // shared auto and walk
    }

    if (leg.mode !== "walk") {
      // everything except walking
      vehicles += 1;
    }
  }

  return {
    legs: legs,
    total_cost_inr: cost,
    total_time_min: time,
    transfers: Math.max(vehicles - 1, 0),
  };
}

module.exports = getSummary;
