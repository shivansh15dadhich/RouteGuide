const express = require("express");
const Edge = require("../models/Edge");
const buildGraph = require("../engine/graph");
const findRoutes = require("../engine/findRoutes");
const groupLegs = require("../engine/groupLegs");
const getSummary = require("../engine/getSummary");
const pickBest = require("../engine/pickBest");
const router = express.Router();

const MAX_CHANGES = 2;

// GET /api/journeys?from=skit&to=jaipur_junction
router.get("/", async (req, res) => {
  try {
    const { from, to } = req.query;

    if (!from || !to) {
      return res.status(400).json({ message: "from and to are required" });
    }
    if (from === to) {
      return res.status(400).json({ message: "from and to must be different" });
    }

    // lean() gives plain objects, so { ...edge } copies them correctly
    const edges = await Edge.find().lean();
    const graph = buildGraph(edges);

    // hasOwn checks that the place is really a key in the graph
    if (!Object.hasOwn(graph, from) || !Object.hasOwn(graph, to)) {
      return res.status(404).json({ message: "location not found" });
    }

    const routes = findRoutes(graph, from, to);
    const journeys = routes
      .map((route) => getSummary(groupLegs(route)))
      .filter((journey) => journey.transfers <= MAX_CHANGES); // nobody wants 5 buses
    const best = pickBest(journeys);

    res.status(200).json({ from, to, journeys, best });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to find journeys" });
  }
});

module.exports = router;
