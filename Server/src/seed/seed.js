const connectDB = require("../config/db");
const Edge = require("../models/Edge");
const Location = require("../models/Location");
const mongoose = require("mongoose");
const locations = require("./location.json");
const edges = require("./edge.json");

async function SeedDB() {
  try {
    await connectDB();
    await Route.deleteMany({});
    await Route.insertMany(sampleRoutes);
    console.log("Seed data inserted into Atlas");
  } catch (err) {
    console.error("Seeding error:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}
SeedDB();
