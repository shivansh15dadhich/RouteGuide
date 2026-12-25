const mongoose = require("mongoose");
const LocationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  lat: { type: Number, required: true, min: -90, max: 90 },
  lng: { type: Number, required: true, min: -180, max: 180 },
  type: "string",
});

const Location = mongoose.model("Location", LocationSchema);
module.exports = Location;
