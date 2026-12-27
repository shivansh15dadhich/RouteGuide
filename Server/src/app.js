const locationRoutes = require("./routes/locationRoutes");
const journeyRoutes = require("./routes/journeyRoutes");
const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api/locations", locationRoutes);
app.use("/api/journeys", journeyRoutes);
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;
