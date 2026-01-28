const express = require("express");
const jwt = require("jsonwebtoken");
const { generatePlaybackToken } = require("../utils/videoToken");

const router = express.Router();

router.get("/:id/token", (req, res) => {
  res.json({ playback_token: generatePlaybackToken(req.params.id) });
});

router.get("/:id/stream", (req, res) => {
  try {
    const decoded = jwt.verify(req.query.token, process.env.VIDEO_SECRET);
    if (decoded.videoId !== req.params.id)
      return res.status(403).json({ error: "Invalid token" });

    res.json({
      stream_url: `https://www.youtube.com/embed/${req.params.id}`,
    });
  } catch {
    res.status(403).json({ error: "Token expired" });
  }
});

module.exports = router;
