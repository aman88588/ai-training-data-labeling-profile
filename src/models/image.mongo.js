const mongoose = require("mongoose");

const ImageSchema = new mongoose.Schema({
  imageName: String,
  imageBuffer: Buffer,
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Image", ImageSchema);
