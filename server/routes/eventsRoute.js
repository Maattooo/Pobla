const express = require("express");
const { getDB } = require("../connect.js");
const { ObjectId } = require("mongodb");
const verifyToken = require("../middleware/verifyToken.js");

const router = express.Router();

router.get("/api/events", verifyToken, async (req, res) => {
  try {
    const db = getDB();
    const events = await db.collection("events").find({}).sort({ createdAt: -1 }).toArray();
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

router.post("/api/events", verifyToken, async (req, res) => {
  try {
    const { name, when, time, location } = req.body;
    if (!name || !when || !time || !location)
      return res.status(400).json({ message: "All fields are required." });

    const db = getDB();
    const result = await db.collection("events").insertOne({
      name, when, time, location, createdAt: new Date(),
    });
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

router.put("/api/events/:id", verifyToken, async (req, res) => {
  try {
    const { name, when, time, location } = req.body;
    const db = getDB();
    const result = await db.collection("events").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { name, when, time, location, updatedAt: new Date() } }
    );
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

router.delete("/api/events/:id", verifyToken, async (req, res) => {
  try {
    const db = getDB();
    // Cascade — remove any posts linked to this event
    await db.collection("posts").deleteMany({ eventId: req.params.id });
    const result = await db.collection("events").deleteOne({ _id: new ObjectId(req.params.id) });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;