// Integration tests: these check that the engine files work together.
// They read edge.json directly, so they need no server and no Atlas.
const test = require("node:test");
const assert = require("node:assert");
const edges = require("../src/seed/edge.json");
const buildGraph = require("../src/engine/graph");
const findRoutes = require("../src/engine/findRoutes");
const groupLegs = require("../src/engine/groupLegs");
const getSummary = require("../src/engine/getSummary");
const pickBest = require("../src/engine/pickBest");

// the same steps as journeyRoutes.js, without the limit on changes
function getJourneys(from, to) {
  const routes = findRoutes(buildGraph(edges), from, to);
  return routes.map((route) => getSummary(groupLegs(route)));
}

const best = pickBest(getJourneys("skit", "jaipur_junction"));

test("the cheapest way costs 25", () => {
  assert.strictEqual(best.cheapest.total_cost_inr, 25); // walk 0 + bus 25
});

test("the fastest way takes 41 minutes", () => {
  assert.strictEqual(best.fastest.total_time_min, 41); // direct auto
});

test("the balanced way costs 35, takes 86 minutes and has 1 change", () => {
  assert.strictEqual(best.balanced.total_cost_inr, 35); // shared auto 10 + bus 25
  assert.strictEqual(best.balanced.total_time_min, 86); // 10 + 65 + 11 waiting
  assert.strictEqual(best.balanced.transfers, 1);
});

test("three bus hops become one ride", () => {
  assert.strictEqual(best.balanced.legs.length, 2); // shared auto, then one bus
});

test("an auto is never mixed with a bus", () => {
  const journeys = getJourneys("skit", "amber_fort");
  const withAuto = journeys.filter((journey) =>
    journey.legs.some((leg) => leg.mode === "auto"),
  );
  assert.strictEqual(withAuto.length, 1); // only the direct auto
  assert.strictEqual(withAuto[0].legs.length, 1); // and nothing else in it
});
