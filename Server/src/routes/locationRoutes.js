const express = require("express");
const Location = require("../models/Location");
const mongoose = require("mongoose");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const locations = await Location.find();
    res.status(200).json(locations);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch locations", error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const location = await Location.findOne({ id: id });
    if (!location) {
      return res.status(404).json({ message: "location not found " });
    }
    res.status(200).json(location);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch location", error: err.message });
  }
});
module.exports = router;
