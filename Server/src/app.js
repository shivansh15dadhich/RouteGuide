const locationRoutes = require("./routes/locationRoutes");
const express = require("express");
const app = express();


app.use(express.json());
app.use("/api/locations", locationRoutes);
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;
