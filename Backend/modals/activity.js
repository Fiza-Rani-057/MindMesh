
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    action: {
      type: String,
      required: true,
      enum: [
        "created",
        "updated",
        "deleted",
        "uploaded",
        "favorited",
        "unfavorited",
        "archived",
        "restored",
      ],
    },

    itemType: {
      type: String,
      required: true,
      enum: [
        "note",
        "bookmark",
        "document",
        "collection",
        "tag",
        "journal",
      ],
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);

