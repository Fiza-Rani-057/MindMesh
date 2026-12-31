
const mongoose = require("mongoose");

const journalSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      default: "My Daily Journal",
    },

    content: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    mood: {
      type: String,
      enum: [
        "Happy",
        "Sad",
        "Excited",
        "Calm",
        "Stressed",
        "Neutral",
      ],
      default: "Neutral",
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Journal", journalSchema);
