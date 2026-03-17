const mongoose = require("mongoose");

const AnalysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  code: String,
  result: Object
}, { timestamps: true });

module.exports = mongoose.model("Analysis", AnalysisSchema);