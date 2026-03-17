const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🔥 MongoDB Connected Successfully");
    return true;
  } catch (err) {
    console.error("❌ DB Error:", err.message);
    console.log("📝 Tip: Install MongoDB or the app will use fallback mode");
    return false;
  }
};

module.exports = connectDB;