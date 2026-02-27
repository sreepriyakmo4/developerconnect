const express = require("express");
const auth = require("../middleware/auth");
const CollabRequest = require("../models/CollabRequest");

const router = express.Router();

// POST /api/requests  { toUserId, message }
router.post("/", auth, async (req, res) => {
  const { toUserId, message } = req.body;
  if (!toUserId) return res.status(400).json({ error: "toUserId required" });

  const existing = await CollabRequest.findOne({
    from: req.userId,
    to: toUserId,
    status: "pending",
  });

  if (existing) return res.status(409).json({ error: "Request already pending" });

  const r = await CollabRequest.create({
    from: req.userId,
    to: toUserId,
    message: message || "",
  });

  res.json(r);
});

// GET /api/requests/inbox
router.get("/inbox", auth, async (req, res) => {
  const inbox = await CollabRequest.find({ to: req.userId })
    .populate("from", "name role skills yearsOfExperience pastProjects github linkedin")
    .sort({ createdAt: -1 });

  res.json(inbox);
});

// PATCH /api/requests/:id  { status: accepted|declined }
router.patch("/:id", auth, async (req, res) => {
  const { status } = req.body;
  if (!["accepted", "declined"].includes(status)) return res.status(400).json({ error: "Invalid status" });

  const r = await CollabRequest.findOneAndUpdate(
    { _id: req.params.id, to: req.userId },
    { status },
    { new: true }
  );

  if (!r) return res.status(404).json({ error: "Not found" });
  res.json(r);
});

module.exports = router;