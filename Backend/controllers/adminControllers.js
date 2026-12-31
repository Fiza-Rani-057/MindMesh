
const User = require("../modals/user.js");
const Note = require("../modals/note.js");
const Bookmark = require("../modals/bookmark.js");
const Document = require("../modals/document.js");
const Collection = require("../modals/Collection.js");
const Tag = require("../modals/Tag.js");
const Activity = require("../modals/activity.js");

// =================================
// ADMIN DASHBOARD STATS
// =================================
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

// =================================
// GET ALL USERS
// =================================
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

// =================================
// GET SINGLE USER
// =================================
const getSingleUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// DELETE USER
// =================================
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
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

// =================================
// UPDATE USER ROLE
// =================================
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({
        message: "Invalid role",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User role updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// GET ALL NOTES
// =================================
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

// =================================
// DELETE ANY NOTE
// =================================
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
    res.status(500).json({ message: error.message });
  }
};

// =================================
// GET ALL BOOKMARKS
// =================================
const getAllBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All bookmarks fetched successfully",
      count: bookmarks.length,
      bookmarks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// DELETE ANY BOOKMARK
// =================================
const deleteAnyBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    await Bookmark.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Bookmark deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// GET ALL DOCUMENTS
// =================================
const getAllDocuments = async (req, res) => {
  try {
    const documents = await Document.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All documents fetched successfully",
      count: documents.length,
      documents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// DELETE ANY DOCUMENT
// =================================
const deleteAnyDocument = async (req, res) => {
  try {
    const fs = require("fs");
    const path = require("path");

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    if (document.filePath) {
      const filePath = path.resolve(__dirname, "..", document.filePath);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Document.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Document deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// GET ALL COLLECTIONS
// =================================
const getAllCollections = async (req, res) => {
  try {
    const collections = await Collection.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All collections fetched successfully",
      count: collections.length,
      collections,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// DELETE ANY COLLECTION
// =================================
const deleteAnyCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id);

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    await Collection.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Collection deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// GET ALL TAGS
// =================================
const getAllTags = async (req, res) => {
  try {
    const tags = await Tag.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All tags fetched successfully",
      count: tags.length,
      tags,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// DELETE ANY TAG
// =================================
const deleteAnyTag = async (req, res) => {
  try {
    const tag = await Tag.findById(req.params.id);

    if (!tag) {
      return res.status(404).json({
        message: "Tag not found",
      });
    }

    await Tag.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Tag deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// GET ALL ACTIVITIES
// =================================
const getAllActivities = async (req, res) => {
  try {
    const activities = await Activity.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All activities fetched successfully",
      count: activities.length,
      activities,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// DELETE ANY ACTIVITY
// =================================
const deleteAnyActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        message: "Activity not found",
      });
    }

    await Activity.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Activity deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================================
// EXPORTS
// =================================
module.exports = {
  getAdminStats,

  getAllUsers,
  getSingleUser,
  deleteUser,
  updateUserRole,

  getAllNotes,
  deleteAnyNote,

  getAllBookmarks,
  deleteAnyBookmark,

  getAllDocuments,
  deleteAnyDocument,

  getAllCollections,
  deleteAnyCollection,

  getAllTags,
  deleteAnyTag,

  getAllActivities,
  deleteAnyActivity,
};
