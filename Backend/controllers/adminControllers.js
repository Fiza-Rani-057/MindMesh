const User = require("../modals/user.js");
const Note = require("../modals/note.js");
const Bookmark = require("../modals/bookmark.js");
const Document = require("../modals/document.js");
const Collection = require("../modals/Collection.js");
const Tag = require("../modals/Tag.js");
const Activity = require("../modals/activity.js");

// ADMIN DASHBOARD STATS
const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalAdmins,
      totalNotes,
      totalBookmarks,
      totalDocuments,
      totalCollections,
      totalTags,
      totalActivities,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "admin" }),
      Note.countDocuments(),
      Bookmark.countDocuments(),
      Document.countDocuments(),
      Collection.countDocuments(),
      Tag.countDocuments(),
      Activity.countDocuments(),
    ]);

    res.status(200).json({
      message: "Admin dashboard stats fetched successfully",
      stats: {
        totalUsers,
        totalAdmins,
        totalNotes,
        totalBookmarks,
        totalDocuments,
        totalCollections,
        totalTags,
        totalActivities,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL USERS
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All users fetched successfully",
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        message: "Admin account cannot be deleted",
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE USER ROLE
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User role updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE USER
const getSingleUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL NOTES
const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All notes fetched successfully",
      count: notes.length,
      notes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAnyNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// EXPORTS
module.exports = {
  getAdminStats,
  deleteAnyNote,
  getAllUsers,
  deleteUser,
  updateUserRole,
  getSingleUser,
  getAllNotes,
};
