const mongoose = require("mongoose");
 require("dotenv").config();
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("db connected ");
  } catch (err) {
    console.log("db not connected ", err.message);
    process.exit(1);
  }
}
module.exports = connectDB;
