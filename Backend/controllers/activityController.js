
const Activity = require("../modals/activity.js");

// CREATE ACTIVITY
const createActivity = async (req, res) => {
  try {
    const { action, itemType, title } = req.body;

    if (!action || !itemType || !title || !title.trim()) {
      return res.status(400).json({
        message: "Action, itemType and title are required",
      });
    }

    const activity = await Activity.create({
      user: req.user.id,
      action,
      itemType,
      title,
    });

    res.status(201).json({
      message: "Activity created successfully",
      activity,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL ACTIVITIES
const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: activities.length,
      activities,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE ACTIVITY
const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!activity) {
      return res.status(404).json({
        message: "Activity not found",
      });
    }

    res.status(200).json({
      message: "Activity deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createActivity,
  getActivities,
  deleteActivity,
};
