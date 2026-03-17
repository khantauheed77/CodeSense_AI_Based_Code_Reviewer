const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🔥 MongoDB Connected Successfully");
    return true;
  } catch (error) {
    console.error("❌ DB Connection Error: ", error.message);
    console.log('📝 Tip: Make sure MongoDB is running or use MongoDB Atlas');
    throw error;
  }
};

module.exports = connectDB;