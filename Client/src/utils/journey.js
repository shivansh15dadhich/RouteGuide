// Small helpers that turn API data into what the screen shows.

const MODES = {
  walk: { name: "Walk", color: "#45526b" },
  shared_auto: { name: "Shared auto", color: "#0b7a5b" },
  auto: { name: "Auto", color: "#9a5b00" },
  bus: { name: "Bus", color: "#1d4ed8" },
};

export function getColor(leg) {
  return MODES[leg.mode].color;
}

// "Bus AC-07", "Walk"
export function getLegName(leg) {
  const name = MODES[leg.mode].name;
  return leg.route_id ? `${name} ${leg.route_id}` : name;
}

// "Shared auto, then Bus AC-07"
export function describeJourney(journey) {
  return journey.legs.map(getLegName).join(", then ");
}

// 86 -> "1 h 26 min"
export function formatTime(minutes) {
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (hours === 0) return `${rest} min`;
  if (rest === 0) return `${hours} h`;
  return `${hours} h ${rest} min`;
}

// auto fares are my estimate, so they say "about"
export function formatLegCost(leg) {
  if (leg.mode === "walk") return "Free";
  if (leg.mode === "auto") return `about ₹${leg.cost_inr}`;
  return `₹${leg.cost_inr}`;
}

// ["Balanced", "Cheapest", "Fastest"] -> "Balanced, Cheapest and Fastest"
export function joinLabels(labels) {
  return new Intl.ListFormat("en-GB").format(labels);
}

export function formatChanges(count) {
  if (count === 0) return "No changes";
  return count === 1 ? "1 change" : `${count} changes`;
}

// Turns { balanced, cheapest, fastest } into 1 to 3 cards.
// If one journey wins twice, it becomes one card with two labels.
export function getCards(best) {
  const winners = [
    { label: "Balanced", journey: best.balanced },
    { label: "Cheapest", journey: best.cheapest },
    { label: "Fastest", journey: best.fastest },
  ];
  const cards = [];

  for (const { label, journey } of winners) {
    const same = cards.find((card) => isSameJourney(card.journey, journey));
    if (same) {
      same.labels.push(label);
    } else {
      cards.push({ labels: [label], journey });
    }
  }

  return cards;
}

// === would say "different" here, because each journey in the JSON
// becomes its own object. So I compare what is inside them.
function isSameJourney(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
