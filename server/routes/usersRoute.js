const express = require("express");
const bcrypt = require("bcrypt");
const { getDB } = require("../connect.js");
const { ObjectId } = require("mongodb");

const SALT_ROUNDS = 10;
const usersRoute = express.Router();

usersRoute.route("/users").get(async (req, res) => {
  try {
    const db = getDB();
    const data = await db.collection("users").find({}).toArray();

    if (data.length === 0) {
      return res.status(404).json({ message: "No users found." });
    }

    // Never send passwords to the client
    const safe = data.map(({ password, ...rest }) => rest);
    res.json(safe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

usersRoute.route("/users/:id").get(async (req, res) => {
  try {
    const db = getDB();
    const data = await db.collection("users").findOne({ _id: new ObjectId(req.params.id) });

    if (!data) {
      return res.status(404).json({ message: "User not found." });
    }

    const { password, ...safe } = data;
    res.json(safe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

usersRoute.route("/users").post(async (req, res) => {
  try {
    const { name, username, password } = req.body;

    if (!name || !username || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const db = getDB();

    const existing = await db.collection("users").findOne({ username });
    if (existing) {
      return res.status(409).json({ message: "Username already taken." });
    }

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const data = await db.collection("users").insertOne({ name, username, password: hashed });

    res.status(201).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

usersRoute.route("/users/:id").put(async (req, res) => {
  try {
    const { name, username, password } = req.body;
    const db = getDB();

    const updateFields = {};
    if (name) updateFields.name = name;
    if (username) updateFields.username = username;
    if (password) updateFields.password = await bcrypt.hash(password, SALT_ROUNDS);

    const data = await db.collection("users").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updateFields }
    );

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

usersRoute.route("/users/:id").delete(async (req, res) => {
  try {
    const db = getDB();
    const data = await db.collection("users").deleteOne({ _id: new ObjectId(req.params.id) });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = usersRoute;