const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  email:  { type: String, required: true },
  course: { type: String, required: true },
  image:  { type: String, default: "" }, // optional, ছবির filename
});

module.exports = mongoose.model("Student", studentSchema);