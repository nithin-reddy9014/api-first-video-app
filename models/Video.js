const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({
  title: String,
  description: String,
  youtube_id: String,
  thumbnail_url: String,
  is_active: Boolean,
});

module.exports = mongoose.model("Video", videoSchema);
