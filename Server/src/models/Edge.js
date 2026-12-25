const mongoose = require("mongoose");

const Edgeschema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true },
  mode: {
    type: String,
    required: true,
    enum: ["walk", "shared_auto", "auto", "bus", "cab"],
  },
  route_id: {
    type: String,
    required: function () {
      return this.mode === "bus";
    },
  },
  distance_km: {
    type: Number,
    required: true,
    min: 0,
  },
  duration_min: { type: Number, required: true, min: 0 },
  cost_inr: { type: Number, min: 0 },
  status: { type: String, required: true, enum: ["checked", "estimate"] },
});
Edgeschema.index({ from: 1, to: 1, mode: 1, route_id: 1 }, { unique: true });
const Edge = mongoose.model("Edge", Edgeschema);
module.exports = Edge;
