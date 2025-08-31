const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  assignedTo: { type: String, default: "all" },
  status: { type: String, enum: ["pending", "in-progress", "complete"], default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
