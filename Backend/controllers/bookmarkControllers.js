
const Bookmark = require("../modals/bookmark.js");
const Activity = require("../modals/activity.js");

// CREATE BOOKMARK
const createBookmark = async (req, res) => {
  try {
    const { title, url, description, tags } = req.body;

    if (!title || !url) {
      return res.status(400).json({
        message: "Title and URL are required",
      });
    }

    const bookmark = await Bookmark.create({
      title,
      url,
      description,
      tags,
      user: req.user.id,
    });

    await Activity.create({
      user: req.user.id,
      action: "created",
      itemType: "bookmark",
      title: bookmark.title,
    });

    res.status(201).json({
      message: "Bookmark created successfully",
      bookmark,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOOKMARKS
const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: bookmarks.length,
      bookmarks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE BOOKMARK
const getBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    res.status(200).json({ bookmark });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE BOOKMARK
const updateBookmark = async (req, res) => {
  try {
    const { title, url, description, tags, isFavorite } = req.body;

    const bookmark = await Bookmark.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { title, url, description, tags, isFavorite },
      { new: true, runValidators: true }
    );

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "updated",
      itemType: "bookmark",
      title: bookmark.title,
    });

    res.status(200).json({
      message: "Bookmark updated successfully",
      bookmark,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE BOOKMARK
const deleteBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "deleted",
      itemType: "bookmark",
      title: bookmark.title,
    });

    res.status(200).json({
      message: "Bookmark deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBookmark,
  getBookmarks,
  getBookmark,
  updateBookmark,
  deleteBookmark,
};
