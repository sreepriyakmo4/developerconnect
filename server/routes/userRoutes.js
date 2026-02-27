const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/users/me
router.get("/me", auth, async (req, res) => {
  const u = await User.findById(req.userId).select("-passwordHash");
  res.json(u);
});

// PUT /api/users/me  (create/update profile)
router.put("/me", auth, async (req, res) => {
  const payload = req.body;

  // Decide profile complete
  const isComplete =
    !!payload.name &&
    !!payload.role &&
    Array.isArray(payload.skills) &&
    payload.skills.length > 0;

  const u = await User.findByIdAndUpdate(
    req.userId,
    { ...payload, isProfileComplete: isComplete },
    { new: true }
  ).select("-passwordHash");

  res.json(u);
});

/**
 * GET /api/users/search?role=Frontend&skills=react,js
 * Returns developers sorted by:
 *   - yearsOfExperience desc
 *   - pastProjects count desc
 *   - updatedAt desc
 */
router.get("/search", auth, async (req, res) => {
  const { role, skills } = req.query;

  const q = {};
  if (role) q.role = role;

  if (skills) {
    const arr = String(skills)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    // match any skill
    q.skills = { $in: arr };
  }

  const users = await User.find(q)
    .select("-passwordHash")
    .sort({ yearsOfExperience: -1, "pastProjects.length": -1, updatedAt: -1 })
    .limit(50);

  // don’t return yourself
  const filtered = users.filter((u) => String(u._id) !== String(req.userId));
  res.json(filtered);
});

module.exports = router;