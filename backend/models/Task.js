const mongoose = require("mongoose")

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  materia: { type: String },
  fecha: { type: Date },
  prioridad: { type: String, enum: ["Alta", "Media", "Baja"], default: "Media" },
  completed: { type: Boolean, default: false },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("Task", TaskSchema)


