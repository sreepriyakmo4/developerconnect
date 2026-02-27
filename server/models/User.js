const mongoose = require("mongoose");

const PastProjectSchema = new mongoose.Schema(
  {
    title: String,
    tech: [String],
    link: String,
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    // auth
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },

    // profile
    name: { type: String, default: "" },
    role: { type: String, default: "" }, // Frontend, Backend, UIUX, AI, Fullstack...
    skills: { type: [String], default: [] },

    experienceLevel: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
    yearsOfExperience: { type: Number, default: 0 },
    pastProjects: { type: [PastProjectSchema], default: [] },

    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    bio: { type: String, default: "" },

    isProfileComplete: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);