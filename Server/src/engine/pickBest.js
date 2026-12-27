const RUPEES_PER_MINUTE = 1;
const RUPEES_PER_CHANGE = 10;

function getScore(journey) {
  return (
    journey.total_cost_inr +
    journey.total_time_min * RUPEES_PER_MINUTE +
    journey.transfers * RUPEES_PER_CHANGE
  );
}

function pickBest(journeys) {
  const byCost = [...journeys].sort((a, b) => a.total_cost_inr - b.total_cost_inr);
  const byTime = [...journeys].sort((a, b) => a.total_time_min - b.total_time_min);
  const byScore = [...journeys].sort((a, b) => getScore(a) - getScore(b));

  return {
    cheapest: byCost[0],
    fastest: byTime[0],
    balanced: byScore[0],
  };
}

module.exports = pickBest;