const express = require("express");
const auth = require("../middleware/auth");
const Room = require("../models/Room");
const RoomMessage = require("../models/RoomMessage");

const router = express.Router();

// POST /api/rooms { name, memberIds: [] }
router.post("/", auth, async (req, res) => {
  const { name, memberIds } = req.body;
  if (!name) return res.status(400).json({ error: "name required" });

  const members = Array.isArray(memberIds) ? memberIds : [];
  const room = await Room.create({
    name,
    createdBy: req.userId,
    members: Array.from(new Set([req.userId, ...members])),
  });

  res.json(room);
});

// GET /api/rooms
router.get("/", auth, async (req, res) => {
  const rooms = await Room.find({ members: req.userId })
    .sort({ updatedAt: -1 })
    .populate("members", "name role");
  res.json(rooms);
});

// GET /api/rooms/:id/messages
router.get("/:id/messages", auth, async (req, res) => {
  const room = await Room.findOne({ _id: req.params.id, members: req.userId });
  if (!room) return res.status(404).json({ error: "Room not found" });

  const msgs = await RoomMessage.find({ roomId: req.params.id })
    .populate("sender", "name")
    .sort({ createdAt: 1 })
    .limit(200);

  res.json(msgs);
});

// POST /api/rooms/:id/messages { text }
router.post("/:id/messages", auth, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "text required" });

  const room = await Room.findOne({ _id: req.params.id, members: req.userId });
  if (!room) return res.status(404).json({ error: "Room not found" });

  const msg = await RoomMessage.create({
    roomId: req.params.id,
    sender: req.userId,
    text,
  });

  res.json(msg);
});

module.exports = router;