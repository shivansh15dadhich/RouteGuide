const connectDB = require("../config/db");
const Edge = require("../models/Edge.js");
const Location = require("../models/Location.js");
const mongoose = require("mongoose");
const locations = require("./location.json");
const edges = require("./edge.json");

async function SeedDB() {
  try {
    await connectDB();
    await Location.init(); // wait for the unique index
    await Location.deleteMany({}); // remove old data
    await Location.insertMany(locations); // add the data from the JSON file
    await Edge.init();
    await Edge.deleteMany({});
    await Edge.insertMany(edges);
    console.log("Seed data inserted into Atlas");
  } catch (err) {
    console.error("Seeding error:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}
SeedDB();
