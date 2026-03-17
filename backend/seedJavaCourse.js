require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./models/Course");
const javaCourse = require("./data/javaCourse");

const seedJavaCourse = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Check if Java course already exists
    const existingCourse = await Course.findOne({ title: "Java Full Course" });
    
    if (existingCourse) {
      console.log("📚 Java course already exists, updating...");
      await Course.findByIdAndUpdate(existingCourse._id, javaCourse);
      console.log("✅ Java course updated successfully!");
    } else {
      console.log("📚 Adding Java course to database...");
      await Course.create(javaCourse);
      console.log("✅ Java course added successfully!");
    }

    // Close connection
    await mongoose.connection.close();
    console.log("🔌 Database connection closed");
    
  } catch (error) {
    console.error("❌ Error seeding Java course:", error);
    process.exit(1);
  }
};

seedJavaCourse();