const express = require("express");
const { getDB } = require("../connect.js");
const { ObjectId } = require("mongodb");
const verifyToken = require("../middleware/verifyToken.js");

const router = express.Router();

// Public — no token needed, home page reads this
// Must be defined BEFORE /api/posts to avoid Express treating "public" as an :id
router.get("/api/posts/public", async (req, res) => {
  try {
    const db = getDB();
    const posts = await db.collection("posts")
      .find({ archived: false })
      .sort({ createdAt: -1 })
      .toArray();
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// Admin — all posts including archived
router.get("/api/posts", verifyToken, async (req, res) => {
  try {
    const db = getDB();
    const posts = await db.collection("posts").find({}).sort({ createdAt: -1 }).toArray();
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

router.post("/api/posts", verifyToken, async (req, res) => {
  try {
    const { eventId, eventName, eventDate, details, image } = req.body;
    if (!eventId || !details)
      return res.status(400).json({ message: "Event and details are required." });

    const db = getDB();

    // Pull location and time from the referenced event
    let location = "";
    let time = "";
    try {
      const event = await db.collection("events").findOne({ _id: new ObjectId(eventId) });
      if (event) { location = event.location || ""; time = event.time || ""; }
    } catch (_) {}

    const result = await db.collection("posts").insertOne({
      eventId, eventName, eventDate, details,
      image: image || "",
      location, time,
      archived: false,
      createdAt: new Date(),
    });
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

router.put("/api/posts/:id", verifyToken, async (req, res) => {
  try {
    const db = getDB();
    const allowed = ["eventId", "eventName", "eventDate", "details", "image", "archived", "location", "time"];
    const updates = { updatedAt: new Date() };
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }
    const result = await db.collection("posts").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updates }
    );
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

router.delete("/api/posts/:id", verifyToken, async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("posts").deleteOne({ _id: new ObjectId(req.params.id) });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;