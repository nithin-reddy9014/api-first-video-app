const jwt = require("jsonwebtoken");

exports.generatePlaybackToken = (videoId) =>
  jwt.sign({ videoId }, process.env.VIDEO_SECRET, { expiresIn: "5m" });
