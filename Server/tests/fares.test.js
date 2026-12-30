// Unit tests: each one checks a single fare function on its own.
const test = require("node:test");
const assert = require("node:assert");
const { getBusFare, getAutoFare } = require("../src/engine/fares");

// strictEqual(what I got, what I expect)

test("a 3 km bus ride costs 10", () => {
  assert.strictEqual(getBusFare(3), 10); // 3 km is still inside the first slab
});

test("just over 3 km moves to the next fare", () => {
  assert.strictEqual(getBusFare(3.1), 15);
});

test("a 16.3 km bus ride costs 25", () => {
  assert.strictEqual(getBusFare(16.3), 25); // Jagatpura Phatak to Jaipur Junction
});

test("there is no bus fare above 70 km", () => {
  assert.strictEqual(getBusFare(80), null); // the fare chart ends at 70 km
});

test("the first km by auto costs 30", () => {
  assert.strictEqual(getAutoFare(1), 30);
});

test("a 17.2 km auto ride costs 257", () => {
  assert.strictEqual(getAutoFare(17.2), 257); // 30 + 16.2 x 14 = 256.8, rounded
});
