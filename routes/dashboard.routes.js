const express = require("express");
const Video = require("../models/Video");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const videos = await Video.find({ is_active: true }).limit(2);
  res.json(
    videos.map((v) => ({
      id: v._id,
      title: v.title,
      description: v.description,
      thumbnail_url: v.thumbnail_url,
    })),
  );
});

module.exports = router;
