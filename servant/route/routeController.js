const express = require("express");
const router = express.Router();
const Message = require("../models/guestbookSchema");

router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const newMsg = await Message.create({
      name: req.body.name || "Anonymous",
      message: req.body.message,
    });
    res.status(201).json(newMsg);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;